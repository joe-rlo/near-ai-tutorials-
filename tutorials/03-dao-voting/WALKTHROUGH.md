# DAO Voting Walkthrough

## DAO Architecture

```
Members → Submit Proposals → Vote → Execute

State:
- members: Map<AccountId, VotingWeight>
- proposals: Vector<Proposal>
- votes: Map<ProposalId, Map<AccountId, Vote>>
- policy: Policy (quorum, period, bond)
- treasury: Balance
```

## Voting Mechanics

### Proposal Lifecycle

1. **Created**: Member submits with bond
2. **Active**: Voting period open
3. **Approved/Rejected**: Period ends, votes counted
4. **Executed**: Approved proposals run automatically
5. **Expired**: Rejected or not executed

### Vote Counting

```rust
fn tally_votes(&self, proposal_id: u64) -> VoteResult {
    let votes = self.votes.get(&proposal_id);
    let total_weight: u128 = self.members.values().sum();
    let approve_weight: u128 = votes.filter(|v| v == Vote::Approve).sum();
    
    if approve_weight * 100 / total_weight >= self.policy.quorum_percentage {
        VoteResult::Approved
    } else {
        VoteResult::Rejected
    }
}
```

### Execution

```rust
fn execute_proposal(&mut self, proposal_id: u64) {
    match proposal.kind {
        ProposalKind::Transfer { receiver, amount } => {
            Promise::new(receiver).transfer(amount);
        }
        ProposalKind::AddMember { account, weight } => {
            self.members.insert(account, weight);
        }
        // ...
    }
}
```

## Security Patterns

1. **Proposal bonds**: Prevent spam, refunded if approved
2. **Time locks**: Cannot execute immediately
3. **Quorum**: Require minimum participation
4. **Re-voting prevention**: One vote per member per proposal
5. **Access control**: Only members can propose/vote
