#!/bin/bash
set -e

# Configuration
CONTRACT_NAME=${1:-"my-token.testnet"}
OWNER_ID=${2:-$CONTRACT_NAME}
INITIAL_SUPPLY="1000000000000000000000000" # 1,000,000 tokens with 18 decimals

echo "Building contract..."
cd contracts
cargo build --target wasm32-unknown-unknown --release

echo "Deploying to $CONTRACT_NAME..."
near contract deploy $CONTRACT_NAME \
  use-file target/wasm32-unknown-unknown/release/fungible_token.wasm \
  with-init-call new json-args "{\"owner_id\":\"$OWNER_ID\",\"total_supply\":\"$INITIAL_SUPPLY\",\"metadata\":{\"name\":\"My Token\",\"symbol\":\"MTK\",\"decimals\":18}}" \
  prepaid-gas '100.0 Tgas' \
  attached-deposit '0 NEAR' \
  network-config testnet \
  sign-with-keychain send

echo "✅ Contract deployed successfully!"
echo ""
echo "Contract ID: $CONTRACT_NAME"
echo "Owner: $OWNER_ID"
echo "Initial Supply: 1,000,000 MTK"
echo ""
echo "Next steps:"
echo "1. Update frontend/.env with VITE_CONTRACT_ID=$CONTRACT_NAME"
echo "2. cd frontend && npm install && npm run dev"
