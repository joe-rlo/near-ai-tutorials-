# DeFi Dashboard Walkthrough

## Architecture

```
View-Only dApp
└── No contracts needed
    └── Query existing contracts via RPC
        ├── Account state
        ├── Token balances
        ├── NFT ownership
        └── DeFi protocol positions
```

## Key Queries

### Account State
```typescript
const state = await provider.viewAccount({ accountId: 'alice.near' });
// { balance: { total, available, staked }, storageUsage }
```

### Token Balances
```typescript
const balance = await near.view('wrap.near', 'ft_balance_of', {
  account_id: 'alice.near'
});
```

### NFTs
```typescript
const tokens = await near.view('nft.near', 'nft_tokens_for_owner', {
  account_id: 'alice.near',
  from_index: '0',
  limit: 50
});
```

### DeFi Positions

**Ref Finance LP**:
```typescript
const pools = await near.view('v2.ref-finance.near', 'get_deposits', {
  account_id: 'alice.near'
});
```

**Staking**:
```typescript
const validators = await provider.viewAccessKeyList({ accountId: 'alice.near' });
// Filter staking keys, query validator balances
```

## Optimization

1. **Parallel queries**: Fetch balances concurrently
2. **Caching**: Cache token metadata, prices
3. **Pagination**: Load NFTs/transactions incrementally
4. **Indexer**: Use NEAR Indexer for fast historical data

## Price Feeds

Integrate price oracle:
```typescript
const price = await near.view('price-oracle.near', 'get_price', {
  asset_id: 'wrap.near'
});
```
