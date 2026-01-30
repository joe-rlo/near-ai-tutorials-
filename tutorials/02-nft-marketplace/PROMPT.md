# NFT Marketplace Prompts

**Required Skills**: `near-smart-contracts`, `near-kit`, `near-connect-hooks`

## Prompt 1: Create NEP-171 NFT Contract

```
Using near-smart-contracts, create a NEP-171 compliant NFT contract with:
1. Token minting with metadata (title, description, media URL, copies)
2. NEP-171 methods (nft_transfer, nft_token, nft_tokens_for_owner, nft_total_supply)
3. NEP-178 approval management
4. Token enumeration (pagination support)
5. Royalty tracking (NEP-199)
6. Owner can mint, anyone can query
Include full Cargo.toml and comprehensive tests.
```

## Prompt 2: Create Marketplace Contract

```
Create a marketplace contract for buying/selling NFTs:
1. List NFT for sale (owner sets price, transfers to marketplace)
2. Buy NFT (pay listed price, royalties to creator)
3. Remove listing (owner takes back NFT)
4. Make offer on any NFT
5. Accept/reject offers
6. Storage deposit for sellers
7. Fee mechanism (marketplace takes 2.5%)
Include cross-contract calls to NFT contract and tests.
```

## Prompt 3: React Frontend

```
Using near-kit and near-connect-hooks, create marketplace UI:
1. Home: Featured NFTs, recent sales
2. Mint page: Upload image, set metadata, mint NFT
3. My NFTs: View owned NFTs, list for sale
4. Marketplace: Browse listings, buy, make offers
5. NFT detail page: Full metadata, purchase button, offer form
6. Wallet integration with multi-wallet support
Include image upload to IPFS/Arweave equivalent.
```

## Prompt 4: Deploy and Configure

```
Create deployment scripts:
1. Deploy NFT contract
2. Deploy marketplace contract with NFT contract reference
3. Initialize marketplace with fee settings
4. Frontend configuration with both contract addresses
5. Setup instructions and README
```
