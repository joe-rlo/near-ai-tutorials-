# DeFi Dashboard Prompts

**Required Skills**: `near-kit`, `near-connect-hooks`

## Prompt 1: Account Overview

```
Using near-kit and near-connect-hooks, create portfolio dashboard:
1. Connect wallet or enter any account ID
2. Display NEAR balance (total, available, staked)
3. Fetch and display FT balances:
   - Query known token contracts (wrap.near, usdc.near, etc.)
   - Show token metadata (name, symbol, icon)
   - Calculate USD values using price feeds
4. Account info (creation date, storage usage)
5. Real-time updates with React Query
```

## Prompt 2: NFT Gallery & DeFi Positions

```
Add NFT and DeFi tracking:
1. NFT Gallery:
   - Query NFT contracts for owned tokens
   - Display token metadata and images
   - Grid view with pagination
2. DeFi Positions:
   - Staking: Check validators, delegated amounts
   - Ref Finance: LP positions, pool shares
   - Burrow: Lending/borrowing positions
3. Historical data charts (balances over time)
```

## Prompt 3: Transactions & Analytics

```
Add transaction history and analytics:
1. Transaction list (query via RPC):
   - Filter by type (transfer, function call, stake)
   - Show amounts, recipients, status
   - Link to explorer
2. Analytics:
   - Portfolio allocation chart
   - Net worth over time
   - Transaction volume
3. Export data (CSV, JSON)
4. Compare multiple accounts
5. Watchlist feature
```
