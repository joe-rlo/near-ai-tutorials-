# DAO Voting Prompts

**Required Skills**: `near-smart-contracts`, `near-kit`, `near-connect-hooks`

## Prompt 1: DAO Core Contract

```
Using near-smart-contracts, create a DAO contract with:
1. Member management (add/remove, voting weight)
2. Configuration (quorum %, voting period, proposal bond)
3. Treasury management (deposit, withdraw via proposals)
4. Vote tracking per member per proposal
5. Policy struct with configurable parameters
6. Events for all governance actions
Include initialization with founding members.
```

## Prompt 2: Proposal System

```
Add proposal functionality:
1. Create proposal (types: Transfer, AddMember, RemoveMember, ChangePolicy)
2. Vote on proposal (Approve/Reject/Abstain)
3. Execute proposal after approval (check quorum, voting period ended, majority)
4. Cancel proposal (proposer only, before voting starts)
5. Proposal status tracking (Active, Approved, Rejected, Executed, Expired)
6. Pagination for proposal list
Include comprehensive tests for all proposal types.
```

## Prompt 3: Frontend with Voting UI

```
Using near-kit and near-connect-hooks, create DAO frontend:
1. Dashboard: DAO stats (members, treasury, active proposals)
2. Proposals list: Filter by status, search
3. Create proposal form: Multiple types, validation
4. Proposal detail: Full info, vote buttons, execution status
5. Members page: List members, voting weights
6. My votes: Track user's voting history
7. Real-time updates of vote counts
```

## Prompt 4: Advanced Features

```
Add advanced DAO features:
1. Delegation: Members can delegate voting power
2. Discussion threads: Comments on proposals
3. Proposal templates: Common proposal types
4. Analytics: Voting participation, proposal success rate
5. Notifications: New proposals, vote results
6. Multi-sig execution for high-value proposals
```
