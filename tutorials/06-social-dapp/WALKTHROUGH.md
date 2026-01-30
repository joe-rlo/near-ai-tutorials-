# Social DApp Walkthrough

## Social Graph Structure

```
Users → Profiles → Posts → Interactions

State:
- profiles: Map<AccountId, Profile>
- posts: Vector<Post>
- follows: Map<AccountId, Set<AccountId>>
- likes: Map<PostId, Set<AccountId>>
- comments: Map<PostId, Vector<Comment>>
```

## Key Patterns

### Storage Optimization

```rust
// Don't store all posts in one Vector (expensive)
// Use per-user post vectors
posts_by_user: LookupMap<AccountId, Vector<Post>>

// Index for feed queries
post_index: UnorderedMap<PostId, Post>
```

### Feed Generation

```rust
fn get_feed(&self, account_id: AccountId, limit: u64) -> Vec<Post> {
    let following = self.follows.get(&account_id);
    let mut posts = Vec::new();
    
    for user in following.iter() {
        let user_posts = self.posts_by_user.get(user);
        posts.extend(user_posts.iter().take(10)); // Sample from each
    }
    
    posts.sort_by_key(|p| std::cmp::Reverse(p.timestamp));
    posts.truncate(limit);
    posts
}
```

### Pagination

```rust
fn get_posts(&self, from_index: u64, limit: u64) -> Vec<Post> {
    (from_index..from_index + limit)
        .filter_map(|i| self.posts.get(i))
        .collect()
}
```

## Scalability

1. **Indexer**: Use NEAR Indexer for complex queries
2. **Caching**: Cache feeds, profiles client-side
3. **CDN**: Store images on IPFS/Arweave
4. **Sharding**: Split users across multiple contracts

## NEAR Social Integration

Can integrate with existing social.near contract:
```typescript
await near.call('social.near', 'set', {
  data: {
    [account]: {
      profile: { name, bio, image },
      post: { main: JSON.stringify(postData) }
    }
  }
});
```
