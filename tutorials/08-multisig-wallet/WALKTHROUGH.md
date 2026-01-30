# Multi-Signature Wallet Walkthrough

## Multisig Architecture

```
Owners (M-of-N) → Propose TX → Approve (M times) → Execute

State:
- owners: Set<AccountId>
- threshold: u8 (M)
- transactions: Map<TxId, Transaction>
- approvals: Map<TxId, Set<AccountId>>
- nonce: u64
```

## Core Logic

### Proposal Creation

```rust
#[payable]
pub fn propose_transaction(&mut self, action: Action) -> u64 {
    self.assert_owner();
    
    let tx_id = self.nonce;
    self.nonce += 1;
    
    let transaction = Transaction {
        id: tx_id,
        proposer: env::predecessor_account_id(),
        action,
        approvals: HashSet::new(),
        status: TxStatus::Pending,
        created_at: env::block_timestamp(),
    };
    
    self.transactions.insert(&tx_id, &transaction);
    tx_id
}
```

### Approval

```rust
pub fn approve(&mut self, tx_id: u64) {
    self.assert_owner();
    let caller = env::predecessor_account_id();
    
    let mut tx = self.transactions.get(&tx_id)
        .expect("Transaction not found");
    
    assert_eq!(tx.status, TxStatus::Pending, "Already executed");
    assert!(!tx.approvals.contains(&caller), "Already approved");
    
    tx.approvals.insert(caller);
    self.transactions.insert(&tx_id, &tx);
    
    // Auto-execute if threshold met
    if tx.approvals.len() >= self.threshold as usize {
        self.execute_internal(tx_id);
    }
}
```

### Execution

```rust
fn execute_internal(&mut self, tx_id: u64) {
    let mut tx = self.transactions.get(&tx_id).unwrap();
    
    assert_eq!(tx.status, TxStatus::Pending);
    assert!(tx.approvals.len() >= self.threshold as usize);
    
    tx.status = TxStatus::Executed;
    self.transactions.insert(&tx_id, &tx);
    
    match tx.action {
        Action::Transfer { receiver, amount } => {
            Promise::new(receiver).transfer(amount);
        }
        Action::FunctionCall { contract, method, args, gas, deposit } => {
            Promise::new(contract).function_call(
                method,
                args,
                deposit,
                gas
            );
        }
        Action::Stake { validator, amount } => {
            Promise::new(validator).stake(amount, self.staking_key.clone());
        }
        Action::AddOwner { owner } => {
            self.owners.insert(owner);
        }
        Action::RemoveOwner { owner } => {
            assert!(self.owners.len() > self.threshold as usize);
            self.owners.remove(&owner);
        }
    }
}
```

## Security Patterns

### 1. Double-Approval Prevention

```rust
assert!(!tx.approvals.contains(&caller), "Already approved");
```

### 2. Owner-Only Actions

```rust
fn assert_owner(&self) {
    assert!(
        self.owners.contains(&env::predecessor_account_id()),
        "Not an owner"
    );
}
```

### 3. Threshold Validation

```rust
pub fn change_threshold(&mut self, new_threshold: u8) {
    // This must go through proposal/approval process
    assert!(new_threshold > 0, "Threshold must be positive");
    assert!(
        new_threshold as usize <= self.owners.len(),
        "Threshold exceeds owner count"
    );
    self.threshold = new_threshold;
}
```

### 4. Atomic Execution

```rust
// Mark as executed BEFORE making external calls
tx.status = TxStatus::Executed;
self.transactions.insert(&tx_id, &tx);

// Then make the call
Promise::new(receiver).transfer(amount);
```

## Advanced Features

### Time Locks

```rust
struct Transaction {
    // ...
    ready_at: Option<Timestamp>, // Execute after this time
}

fn execute_internal(&mut self, tx_id: u64) {
    let tx = self.transactions.get(&tx_id).unwrap();
    
    if let Some(ready_at) = tx.ready_at {
        assert!(
            env::block_timestamp() >= ready_at,
            "Time lock not expired"
        );
    }
    
    // ... execute
}
```

### Spending Limits

```rust
struct Config {
    daily_limit: Balance,
    high_value_threshold: Balance, // Require more approvals
}

fn propose_transaction(&mut self, action: Action) -> u64 {
    // Check if amount exceeds high_value_threshold
    if let Action::Transfer { amount, .. } = action {
        if amount > self.config.high_value_threshold {
            // Increase required approvals or add time lock
        }
    }
    // ...
}
```

### Social Recovery

```rust
struct MultisigWallet {
    owners: Set<AccountId>,
    backup_owners: Set<AccountId>, // Recovery addresses
    // ...
}

pub fn recover_wallet(&mut self, new_owners: Vec<AccountId>) {
    // Requires M-of-N approvals from backup_owners
    // Replace current owners
}
```

## Testing Strategies

```rust
#[test]
fn test_multisig_flow() {
    let mut contract = init_contract(vec!["alice", "bob", "charlie"], 2);
    
    // Alice proposes
    let tx_id = contract.propose_transfer("recipient", 100);
    
    // Bob approves (2/3, threshold met)
    contract.approve(tx_id);
    
    // Check executed
    let tx = contract.get_transaction(tx_id);
    assert_eq!(tx.status, TxStatus::Executed);
}

#[test]
#[should_panic(expected = "Already approved")]
fn test_double_approval() {
    let mut contract = init_contract(vec!["alice", "bob"], 2);
    let tx_id = contract.propose_transfer("recipient", 100);
    contract.approve(tx_id);
    contract.approve(tx_id); // Should panic
}
```

## Use Cases

1. **Company Treasury**: Require 3-of-5 C-suite approval
2. **DAO Treasury**: Require M-of-N council approval
3. **Family Funds**: Require 2-of-3 family member approval
4. **Joint Accounts**: Require both parties for large transactions
5. **Custody Solutions**: Institutional multi-approval
