# Cross-Chain Swap Walkthrough

## NEAR Intents Architecture

```
User → Frontend → 1Click API → Intent Network → Destination Chain

No smart contracts needed!
Backend handles:
- Liquidity aggregation
- Cross-chain routing
- Status tracking
```

## Swap Flow

### 1. Get Quote
```typescript
const quote = await fetch('https://1click.chaindefuser.com/v0/quote', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    depositAssetId: 'near:mainnet:wrap.near',
    receiveAssetId: 'evm:1:0xdac17f958d2ee523a2206206994597c13d831ec7', // USDT
    depositAmount: '1000000000000000000000000', // 1 NEAR
    receiverId: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    dry: true // Preview only
  })
});
```

### 2. Get Deposit Address
```typescript
const swap = await fetch('https://1click.chaindefuser.com/v0/quote', {
  method: 'POST',
  body: JSON.stringify({ ...quoteParams, dry: false })
});

// Returns deposit address valid ~10 minutes
const { depositAddress, swapId } = swap;
```

### 3. Deposit Tokens

**NEAR Example**:
```typescript
await near.call(
  'wrap.near',
  'ft_transfer',
  { receiver_id: depositAddress, amount: '1000000000000000000000000' },
  { gas: '30 Tgas', attachedDeposit: '1 yocto' }
);
```

**EVM Example**:
```typescript
const tx = await contract.transfer(depositAddress, amount);
await tx.wait();
```

### 4. Poll Status
```typescript
let status = 'PENDING';
while (!['SUCCESS', 'FAILED', 'REFUNDED'].includes(status)) {
  const result = await fetch(`https://1click.chaindefuser.com/v0/status/${swapId}`);
  status = result.status;
  await new Promise(r => setTimeout(r, 3000));
}
```

## Key Patterns

### Asset IDs
Always use from /v0/tokens, format: `{chain}:{network}:{address}`
- NEAR: `near:mainnet:wrap.near`
- EVM: `evm:1:0xdac...` (1 = Ethereum mainnet)
- Solana: `solana:mainnet:So11...`

### Error Handling
- Quote might fail (insufficient liquidity, unsupported pair)
- Deposit window expires (~10 min)
- Partial deposits possible (will refund or complete with less)
- Network delays (especially Ethereum during congestion)

### UX Tips
1. Show loading time estimates (EVM slow, Solana fast)
2. Warn about gas fees on destination chain
3. Save swap history for user reference
4. Display clear status messages
