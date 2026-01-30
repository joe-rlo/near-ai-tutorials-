# Cross-Chain Swap Prompts

**Required Skills**: `near-intents`, `near-connect-hooks`

## Prompt 1: Swap Widget Core

```
Using near-intents skill, create a React swap widget:
1. Token selector (fetch from /v0/tokens, cache results)
2. Chain selector (EVM, Solana, NEAR, TON, Stellar, Tron)
3. Amount input with validation
4. Quote fetching (POST /v0/quote with dry: true)
5. Display estimated output, fees, execution time
6. Swap button that:
   - Fetches deposit address (dry: false)
   - Shows deposit instructions for selected chain
   - Polls status until completion
Include error handling and loading states.
```

## Prompt 2: Chain-Specific Deposits

```
Add deposit functionality for each chain:
1. EVM (Ethereum, Base, Arbitrum, Polygon, BSC):
   - MetaMask integration
   - Token approval if needed
   - Send transaction with wagmi/ethers
2. Solana:
   - Phantom wallet
   - SPL token transfer
3. NEAR:
   - NEAR wallet selector (near-connect-hooks)
   - NEP-141 transfer
4. TON, Tron, Stellar:
   - Display QR code and address
   - Manual transfer instructions
Include transaction confirmation UI.
```

## Prompt 3: Status Tracking & Polish

```
Add status tracking and UI polish:
1. Status polling (GET /v0/status):
   - Poll every 3s until terminal state
   - Show progress (PENDING → DEPOSIT_CONFIRMED → SUCCESS)
2. Transaction history (localStorage)
3. Notifications for status changes
4. Mobile-responsive design
5. Slippage settings
6. Token balance display
7. Recent swaps list
Include comprehensive error messages and retry logic.
```
