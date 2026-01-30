# AI Agent Walkthrough

## Agent Architecture

```
User → Chat UI → Agent Backend → NEAR Blockchain
                     ↓
                  LLM API (OpenAI/Anthropic)
                     ↓
              Intent Parsing → Action Execution
```

## Core Components

### 1. Intent Parser

```typescript
async function parseIntent(userMessage: string): Promise<Intent> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userMessage }
    ],
    functions: [
      {
        name: 'check_balance',
        description: 'Get NEAR or token balance',
        parameters: {
          type: 'object',
          properties: {
            accountId: { type: 'string' },
            tokenContract: { type: 'string', optional: true }
          }
        }
      },
      {
        name: 'transfer_tokens',
        description: 'Send NEAR or tokens',
        parameters: {
          type: 'object',
          properties: {
            receiver: { type: 'string' },
            amount: { type: 'string' },
            token: { type: 'string', optional: true }
          }
        }
      }
    ]
  });
  
  return response.choices[0].message.function_call;
}
```

### 2. Action Executor

```typescript
async function executeAction(intent: Intent, account: Account) {
  switch (intent.function) {
    case 'check_balance':
      const balance = await account.getAccountBalance();
      return `Your balance is ${formatNearAmount(balance.total)} NEAR`;
    
    case 'transfer_tokens':
      // Request user approval
      const approved = await requestApproval(intent.arguments);
      if (approved) {
        await account.sendMoney(
          intent.arguments.receiver,
          intent.arguments.amount
        );
        return 'Transfer successful!';
      }
      break;
  }
}
```

### 3. Context Management

```typescript
class AgentSession {
  conversationHistory: Message[] = [];
  blockchainContext: {
    accountId: string;
    balances: Map<string, string>;
    recentTransactions: Transaction[];
  };
  
  async addMessage(role: 'user' | 'assistant', content: string) {
    this.conversationHistory.push({ role, content, timestamp: Date.now() });
    
    // Maintain context window
    if (this.conversationHistory.length > 20) {
      this.conversationHistory = this.conversationHistory.slice(-10);
    }
  }
}
```

## Safety Patterns

### 1. Transaction Approval

Always require explicit user approval:
```typescript
if (intent.requiresTransaction) {
  const preview = await generateTransactionPreview(intent);
  const approved = await showApprovalModal(preview);
  if (!approved) return 'Transaction cancelled';
}
```

### 2. Rate Limiting

```typescript
const rateLimiter = new Map<string, number>();

function checkRateLimit(accountId: string): boolean {
  const lastCall = rateLimiter.get(accountId) || 0;
  if (Date.now() - lastCall < 1000) return false;
  rateLimiter.set(accountId, Date.now());
  return true;
}
```

### 3. Input Validation

```typescript
function validateIntent(intent: Intent): boolean {
  // Validate account IDs
  if (intent.arguments.receiver && !isValidAccountId(intent.arguments.receiver)) {
    throw new Error('Invalid account ID');
  }
  
  // Validate amounts
  if (intent.arguments.amount) {
    const amount = parseFloat(intent.arguments.amount);
    if (isNaN(amount) || amount <= 0) {
      throw new Error('Invalid amount');
    }
  }
  
  return true;
}
```

## Example Interactions

**Query:**
```
User: "What's my NEAR balance?"
Agent: *queries blockchain*
Agent: "You have 42.5 NEAR (42.3 available, 0.2 staked)"
```

**Transaction:**
```
User: "Send 5 NEAR to alice.near"
Agent: *generates preview*
Agent: "I'll send 5 NEAR to alice.near. Approve?"
User: "Yes"
Agent: *executes transaction*
Agent: "Sent! Transaction: xyz..."
```

**Analysis:**
```
User: "Analyze my portfolio"
Agent: *queries balances, prices*
Agent: "You hold: 42.5 NEAR ($180), 100 USDC, 5 wNEAR. 
       Your portfolio is 60% NEAR, 40% stablecoins. 
       Consider diversifying into other assets."
```

## NEAR AI Integration

Use NEAR AI Hub for agent registration:
```typescript
await nearAI.registerAgent({
  name: 'Portfolio Assistant',
  capabilities: ['balance_query', 'token_transfer', 'portfolio_analysis'],
  endpoint: 'https://my-agent.com/api'
});
```
