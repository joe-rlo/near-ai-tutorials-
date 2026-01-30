# Prompts for Building Fungible Token dApp

Copy these prompts one by one into your AI assistant with the required skills loaded.

**Required Skills**: `near-smart-contracts`, `near-kit`, `near-connect-hooks`

---

## Prompt 1: Create the Fungible Token Contract

```
Using the near-smart-contracts skill, create a NEP-141 compliant fungible token contract in Rust with the following features:

1. Token metadata: name "My Token", symbol "MTK", decimals 18
2. Initial supply minted to contract owner
3. Implement all NEP-141 required methods:
   - ft_transfer
   - ft_transfer_call
   - ft_total_supply
   - ft_balance_of
4. Storage deposit management (NEP-145)
5. Additional methods:
   - mint(account_id, amount) - owner only
   - burn(amount) - any user can burn their own tokens
6. Proper access control and security
7. Comprehensive events for all state changes

Include complete Cargo.toml with correct dependencies.
```

---

## Prompt 2: Add Contract Tests

```
Add comprehensive unit and integration tests for the fungible token contract:

1. Unit tests for:
   - Initialization and metadata
   - Minting (authorized and unauthorized)
   - Burning (valid and invalid amounts)
   - Transfers (sufficient balance, insufficient balance)
   - Total supply tracking

2. Integration tests using workspaces-rs:
   - Multi-account transfers
   - Storage deposit workflow
   - Cross-contract transfer_call
   - Edge cases (zero amounts, self-transfers)

Include setup/teardown and helper functions.
```

---

## Prompt 3: Create React Frontend with Wallet Integration

```
Using near-kit and near-connect-hooks, create a React frontend (TypeScript + Vite) for the fungible token with:

1. Wallet connection using NearProvider and useNearWallet
   - Support multiple wallets via near-connect
   - Display connected account and balance

2. Components:
   - TokenInfo: Display token metadata and total supply
   - Balance: Show user's token balance (live updates)
   - TransferForm: Transfer tokens to another account with validation
   - MintForm: Mint tokens (visible only to contract owner)
   - TransactionHistory: Recent transactions

3. Features:
   - Real-time balance updates after transactions
   - Loading states and error handling
   - Success/error notifications
   - Input validation (amounts, account IDs)

4. Type-safe contract interaction using near-kit's Contract type

Include package.json, tsconfig.json, vite.config.ts, and all necessary configuration.
```

---

## Prompt 4: Add Deployment Scripts and Documentation

```
Create deployment and setup scripts:

1. deploy.sh for contract deployment to testnet:
   - Build contract with cargo
   - Deploy to testnet account
   - Initialize with metadata
   - Mint initial supply

2. init-frontend.sh to configure frontend:
   - Set contract address
   - Configure network (testnet)
   - Install dependencies

3. README.md in the code directory with:
   - Setup instructions
   - How to run tests
   - Deployment steps
   - Frontend development guide
   - Troubleshooting common issues

4. Environment file template (.env.example) for frontend configuration
```

---

## Expected Results

After running these prompts, you should have:

✅ Complete NEP-141 fungible token contract  
✅ Comprehensive test suite  
✅ React frontend with wallet integration  
✅ Deployment scripts  
✅ Full documentation  

## Next Steps

1. **Test the contract:**
   ```bash
   cd code/contracts
   cargo test
   ```

2. **Build and deploy:**
   ```bash
   ./deploy.sh
   ```

3. **Run the frontend:**
   ```bash
   cd code/frontend
   npm install
   npm run dev
   ```

4. **Customize:**
   - Change token name, symbol, decimals
   - Add allowance system
   - Implement token vesting
   - Add admin controls

## Troubleshooting

**If code doesn't compile:**
- Ensure all dependencies are in Cargo.toml
- Check Rust toolchain: `rustup show`
- Try: `cargo clean && cargo build`

**If tests fail:**
- Check account initialization
- Verify storage deposit amounts
- Review test account setup

**If frontend doesn't connect:**
- Verify contract address in config
- Check network setting (testnet)
- Ensure wallet is installed/enabled

**If deployment fails:**
- Check NEAR CLI is configured: `near account list-keys`
- Verify testnet account has funds
- Try: `near account view-account-summary <account> network-config testnet`
