# AI Agent Prompts

**Required Skills**: `near-ai`, `near-smart-contracts`, `near-kit`

## Prompt 1: Agent Registry Contract

```
Using near-smart-contracts and near-ai, create agent registry:
1. Register agent (name, capabilities, endpoint URL)
2. Agent metadata (description, supported actions)
3. Store agent configuration and state
4. Track agent interactions and reputation
5. Payment system for agent usage
6. Access control for agent operations
Include agent discovery and search.
```

## Prompt 2: AI Agent Backend

```
Create AI agent backend (Node.js/Python):
1. LLM integration (OpenAI/Anthropic API):
   - Parse user intent from natural language
   - Generate function calls for blockchain actions
2. NEAR integration (near-api-js):
   - Query account balances
   - Fetch token prices
   - Execute transactions
3. Action handlers:
   - "Check balance" → query account
   - "Send tokens" → create transfer
   - "What are my NFTs" → query NFT contracts
4. Response generation with context
Include prompt engineering for accurate parsing.
```

## Prompt 3: Multi-Step Workflows

```
Add agent workflow capabilities:
1. Task planning: Break complex requests into steps
2. State management: Remember conversation context
3. Approval flow: Request user confirmation for transactions
4. Error handling and retry logic
5. Example workflows:
   - "Swap 10 NEAR for USDC" → quote → approve → execute → confirm
   - "Find cheapest NFT in collection" → query → compare → present
6. Workflow persistence and resumption
```

## Prompt 4: Chat Frontend

```
Using near-kit and near-connect-hooks, create agent chat UI:
1. Chat interface: Message history, input, suggestions
2. Agent selector: Choose different agents
3. Transaction preview: Show details before approval
4. Execution feedback: Status, txn links
5. Voice input optional
6. Suggested prompts/examples
7. Context panel: Show relevant blockchain data
```

## Prompt 5: Advanced Agent Features

```
Add advanced AI capabilities:
1. Portfolio analysis: Analyze holdings, suggest actions
2. Market monitoring: Alert on price changes, trends
3. Smart contract analysis: Read and explain contract code
4. Automated strategies: DCA, rebalancing, yield farming
5. Multi-agent coordination: Agents work together
6. Learning: Improve from user feedback
```
