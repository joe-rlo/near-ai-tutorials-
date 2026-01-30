# Multi-Signature Wallet Prompts

**Required Skills**: `near-smart-contracts`, `near-kit`, `near-connect-hooks`

## Prompt 1: Multisig Core Contract

```
Using near-smart-contracts, create multisig wallet:
1. Initialization with owners and threshold (M-of-N)
2. Owner management:
   - List owners
   - Add owner (requires M approvals)
   - Remove owner (requires M approvals)
   - Change threshold (requires M approvals)
3. Transaction proposal structure:
   - Propose transfer, function call, or stake action
   - Track proposer, timestamp, approvals
4. Approval tracking per transaction
5. Storage management
Include comprehensive access control.
```

## Prompt 2: Transaction Execution

```
Add transaction proposal and execution:
1. Propose transaction:
   - Transfer NEAR
   - Call contract method
   - Stake/unstake
   - Deploy contract
   - Add/remove owner
2. Approve transaction (owner only, can't approve twice)
3. Revoke approval (before execution)
4. Execute when threshold reached:
   - Verify M approvals from M different owners
   - Execute action atomically
   - Mark as executed
5. Cancel proposal (proposer or after timeout)
6. Query pending/executed transactions
Include tests for all transaction types.
```

## Prompt 3: Frontend Wallet UI

```
Using near-kit and near-connect-hooks, create multisig UI:
1. Dashboard:
   - Wallet balance
   - Pending transactions (need approval)
   - Owner list with threshold
2. Propose transaction:
   - Transfer form (receiver, amount)
   - Contract call form (contract, method, args)
   - Stake form (validator, amount)
3. Transaction list:
   - Status (pending, approved, executed, cancelled)
   - Approvals count (2/3, 3/5, etc.)
   - Approve/revoke buttons
   - Execute button (enabled when threshold met)
4. Owner management page
5. Multi-owner wallet connection (show which owner connected)
```

## Prompt 4: Advanced Security Features

```
Add security and convenience features:
1. Time locks:
   - Delay execution after threshold (e.g., 24h delay for >100 NEAR)
   - Allow cancellation during delay period
2. Transaction limits:
   - Daily spending limit per owner
   - Require more approvals for large amounts
3. Recovery mechanism:
   - Social recovery with backup owners
   - Emergency freeze function
4. Notifications:
   - Alert owners of new proposals
   - Approval reminders
5. Audit log with all actions
```
