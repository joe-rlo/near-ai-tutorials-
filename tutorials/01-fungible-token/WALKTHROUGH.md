# Fungible Token Tutorial Walkthrough

This walkthrough explains the generated code and key concepts for building a NEP-141 fungible token on NEAR.

## Architecture Overview

```
┌─────────────────────────────────────────┐
│           React Frontend                │
│  (near-kit + near-connect-hooks)        │
└──────────────┬──────────────────────────┘
               │
               │ RPC calls
               ▼
┌─────────────────────────────────────────┐
│        NEAR Blockchain (Testnet)        │
│                                          │
│   ┌──────────────────────────────┐     │
│   │  Fungible Token Contract      │     │
│   │  (NEP-141 Rust)               │     │
│   │                               │     │
│   │  - State (balances, supply)   │     │
│   │  - Methods (transfer, mint)   │     │
│   │  - Events                      │     │
│   └──────────────────────────────┘     │
└─────────────────────────────────────────┘
```

## Smart Contract Deep Dive

### 1. Contract Structure

```rust
#[near_bindgen]
pub struct FungibleToken {
    owner_id: AccountId,
    total_supply: Balance,
    balances: LookupMap<AccountId, Balance>,
    metadata: LazyOption<FungibleTokenMetadata>,
}
```

**Key points:**
- `#[near_bindgen]` - Makes struct a NEAR contract
- `LookupMap` - Gas-efficient key-value storage (use for large datasets)
- `LazyOption` - Lazy-loaded data (metadata rarely changes)
- All storage is on-chain, costs NEAR

### 2. NEP-141 Implementation

NEP-141 defines the standard for fungible tokens on NEAR. Required methods:

```rust
fn ft_transfer(
    &mut self,
    receiver_id: AccountId,
    amount: U128,
    memo: Option<String>,
)
```

**Why this matters:**
- Standardization enables wallets, explorers, DEXs to work with any FT
- Memo field for tracking (exchange deposits, notes)
- `U128` type for JSON serialization (JavaScript can't handle u128)

**Security considerations:**
```rust
// ✅ GOOD: Check sender has balance
assert!(sender_balance >= amount, "Insufficient balance");

// ✅ GOOD: Update state before external calls (reentrancy protection)
self.balances.insert(&sender_id, &(sender_balance - amount));
self.balances.insert(&receiver_id, &(receiver_balance + amount));

// ✅ GOOD: Emit events for off-chain tracking
env::log_str(&format!("Transfer {} from {} to {}", amount, sender, receiver));
```

### 3. Storage Management (NEP-145)

NEAR charges for storage. Users must deposit NEAR to cover their balance entry:

```rust
#[payable]
pub fn storage_deposit(&mut self, account_id: Option<AccountId>) {
    let account = account_id.unwrap_or_else(|| env::predecessor_account_id());
    let attached = env::attached_deposit();
    
    // Storage per balance entry ~125 bytes = 0.00125 NEAR
    assert!(attached >= STORAGE_COST, "Insufficient deposit");
    
    self.balances.insert(&account, &0);
}
```

**Pattern:**
1. User calls `storage_deposit` with 0.00125 NEAR attached
2. Contract creates balance entry (initialized to 0)
3. User can now receive tokens

### 4. Access Control

```rust
pub fn mint(&mut self, account_id: AccountId, amount: U128) {
    self.assert_owner();
    // ... minting logic
}

fn assert_owner(&self) {
    assert_eq!(
        env::predecessor_account_id(),
        self.owner_id,
        "Only owner can call this"
    );
}
```

**Key insight:**
- `env::predecessor_account_id()` - Direct caller (safe for access control)
- `env::signer_account_id()` - Original transaction signer (use for auth in callbacks)

### 5. Testing Strategy

**Unit tests** - Fast, test logic in isolation:
```rust
#[test]
fn test_transfer() {
    let mut contract = FungibleToken::new(owner(), supply());
    contract.mint(alice(), 1000.into());
    contract.ft_transfer(bob(), 100.into(), None);
    assert_eq!(contract.ft_balance_of(alice()), 900.into());
}
```

**Integration tests** (workspaces-rs) - Test on real network:
```rust
#[tokio::test]
async fn test_transfer_integration() {
    let worker = workspaces::sandbox().await?;
    let contract = deploy_contract(&worker).await?;
    let alice = worker.dev_create_account().await?;
    
    // Actual blockchain transactions
    let outcome = alice.call(contract.id(), "ft_transfer")
        .args_json(json!({"receiver_id": "bob.test", "amount": "100"}))
        .transact()
        .await?;
    
    assert!(outcome.is_success());
}
```

## Frontend Deep Dive

### 1. Provider Setup

```tsx
import { NearProvider } from 'near-connect-hooks';

function App() {
  return (
    <NearProvider config={{ 
      network: 'testnet',
      walletConnect: { projectId: '...' }  // Optional: WalletConnect support
    }}>
      <TokenApp />
    </NearProvider>
  );
}
```

**What this does:**
- Creates NEAR RPC connection
- Initializes wallet connector (supports 8+ wallets)
- Provides context to all child components

### 2. Wallet Integration

```tsx
import { useNearWallet } from 'near-connect-hooks';

function WalletButton() {
  const { signedAccountId, signIn, signOut, loading } = useNearWallet();
  
  if (loading) return <Spinner />;
  
  return signedAccountId ? (
    <button onClick={signOut}>Disconnect {signedAccountId}</button>
  ) : (
    <button onClick={signIn}>Connect Wallet</button>
  );
}
```

**Key points:**
- `signIn()` shows wallet selector (HOT, Meteor, MyNearWallet, etc.)
- `signedAccountId` persists across page reloads (localStorage)
- `loading` prevents UI flicker during initialization

### 3. Type-Safe Contract Calls

```tsx
import { useNearWallet } from 'near-connect-hooks';
import { Near } from 'near-kit';

function TransferForm() {
  const { provider, signedAccountId } = useNearWallet();
  const [receiver, setReceiver] = useState('');
  const [amount, setAmount] = useState('');
  
  const handleTransfer = async () => {
    const near = new Near({ 
      network: 'testnet',
      provider,
      defaultSignerId: signedAccountId
    });
    
    // Type-safe contract call
    await near.call(
      'token.testnet',
      'ft_transfer',
      { receiver_id: receiver, amount, memo: null },
      { gas: '30 Tgas', attachedDeposit: '1 yocto' }  // 1 yocto required for ft_transfer
    );
  };
  
  return (
    <form onSubmit={handleTransfer}>
      <input value={receiver} onChange={e => setReceiver(e.target.value)} />
      <input value={amount} onChange={e => setAmount(e.target.value)} />
      <button type="submit">Transfer</button>
    </form>
  );
}
```

**Why 1 yocto deposit?**
- NEP-141 requires exactly 1 yoctoNEAR for `ft_transfer` (prevents accidents)
- Ensures user explicitly attaches deposit
- Can be refunded if unused

### 4. View Calls (Free, No Wallet Required)

```tsx
function TokenBalance({ accountId }: { accountId: string }) {
  const { viewFunction } = useNearWallet();
  const [balance, setBalance] = useState<string>('0');
  
  useEffect(() => {
    viewFunction({
      contractId: 'token.testnet',
      method: 'ft_balance_of',
      args: { account_id: accountId }
    }).then(result => setBalance(result));
  }, [accountId]);
  
  return <div>Balance: {balance}</div>;
}
```

**View calls:**
- Free (no gas)
- No wallet required
- Read-only
- Instant (no transaction confirmation)

### 5. Real-Time Updates

```tsx
function LiveBalance() {
  const { signedAccountId, viewFunction } = useNearWallet();
  const [balance, setBalance] = useState('0');
  
  const refreshBalance = async () => {
    const result = await viewFunction({
      contractId: 'token.testnet',
      method: 'ft_balance_of',
      args: { account_id: signedAccountId }
    });
    setBalance(result);
  };
  
  useEffect(() => {
    refreshBalance();
    const interval = setInterval(refreshBalance, 5000);  // Poll every 5s
    return () => clearInterval(interval);
  }, [signedAccountId]);
  
  return <div>{balance} MTK</div>;
}
```

**Better approach with React Query:**
```tsx
import { useQuery } from '@tanstack/react-query';

function LiveBalance() {
  const { signedAccountId, viewFunction } = useNearWallet();
  
  const { data: balance } = useQuery({
    queryKey: ['balance', signedAccountId],
    queryFn: () => viewFunction({
      contractId: 'token.testnet',
      method: 'ft_balance_of',
      args: { account_id: signedAccountId }
    }),
    refetchInterval: 5000,
    enabled: !!signedAccountId
  });
  
  return <div>{balance || '0'} MTK</div>;
}
```

## Key Concepts Explained

### Storage Costs

NEAR charges for on-chain storage:
- 1 byte ≈ 0.00001 NEAR
- Balance entry ≈ 125 bytes ≈ 0.00125 NEAR
- Contract state is persistent (pay once, keep forever)

### Gas

- Measured in gas units (1 TGas = 10^12 gas)
- Typical function call: 30 TGas
- Complex operations: 100-200 TGas
- Max per transaction: 300 TGas
- Unused gas is refunded

### Security Patterns

1. **Checks-Effects-Interactions**
   ```rust
   // Check
   assert!(balance >= amount);
   
   // Effects (update state)
   self.balances.insert(&sender, &(balance - amount));
   
   // Interactions (external calls)
   ext_contract.on_receive(amount);
   ```

2. **Reentrancy Protection**
   - Update state BEFORE external calls
   - Use promises for cross-contract calls
   - Callbacks are private

3. **Integer Overflow**
   - Rust default: panic on overflow (dev)
   - Production: Use checked arithmetic
   ```rust
   let new_balance = balance.checked_add(amount)
       .expect("Overflow");
   ```

## Common Pitfalls

### ❌ Forgetting Storage Deposit
```rust
// This will fail if receiver never called storage_deposit
self.balances.insert(&receiver, &amount);
```

### ✅ Check and Handle
```rust
if !self.balances.contains_key(&receiver) {
    assert!(
        env::attached_deposit() >= STORAGE_COST,
        "Receiver must be registered"
    );
    self.internal_register_account(&receiver);
}
```

### ❌ Using Wrong Account ID
```rust
// Wrong: signer might not be the direct caller
let caller = env::signer_account_id();
```

### ✅ Use Predecessor
```rust
// Correct: direct caller for access control
let caller = env::predecessor_account_id();
```

### ❌ Not Emitting Events
```rust
// Silent transfer - explorers/indexers won't know
self.balances.insert(&sender, &(balance - amount));
```

### ✅ Emit Event
```rust
self.balances.insert(&sender, &(balance - amount));
env::log_str(&format!("EVENT_JSON:{}", json!({
    "standard": "nep141",
    "version": "1.0.0",
    "event": "ft_transfer",
    "data": [{ "old_owner_id": sender, "new_owner_id": receiver, "amount": amount }]
})));
```

## Performance Optimization

### Use Efficient Collections
```rust
// ✅ LookupMap for large datasets (O(1) lookup)
balances: LookupMap<AccountId, Balance>

// ❌ Don't use Vec for account lookups (O(n))
balances: Vec<(AccountId, Balance)>
```

### Lazy Loading
```rust
// ✅ LazyOption for rarely accessed data
metadata: LazyOption<FungibleTokenMetadata>

// ❌ Don't load metadata on every call
metadata: FungibleTokenMetadata  // Loaded into memory every time
```

### Pagination
```rust
// ✅ Return limited results
pub fn get_top_holders(&self, limit: u32) -> Vec<(AccountId, Balance)> {
    // Return first N holders
}

// ❌ Don't return entire dataset
pub fn get_all_holders(&self) -> Vec<(AccountId, Balance)> {
    // Might be 1M+ holders, will run out of gas
}
```

## Next Steps

Now that you understand how fungible tokens work:

1. **Customize**: Change token economics (supply, distribution)
2. **Extend**: Add features (vesting, staking, governance)
3. **Integrate**: Use in other contracts (DEX, lending, gaming)
4. **Audit**: Review security before mainnet

Try [Tutorial 02: NFT Marketplace](../02-nft-marketplace/) to learn about non-fungible tokens!
