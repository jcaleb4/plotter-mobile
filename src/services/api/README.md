# Enhanced RTK Query API with Tags and Cache Invalidation

This directory contains an enhanced RTK Query setup that adds cache management through tags and
invalidation while preserving all the benefits of auto-generated API endpoints.

## Architecture

### Generated Files (DO NOT MODIFY)

- `generated/auth.ts` - Auto-generated auth endpoints
- `generated/friends.ts` - Auto-generated friends endpoints
- `generated/groups.ts` - Auto-generated groups endpoints
- `generated/invitations.ts` - Auto-generated invitations endpoints
- `generated/users.ts` - Auto-generated users endpoints

### Enhanced Files (SAFE TO MODIFY)

- `index.ts` - Base API configuration
- `hooks.ts` - Adds tags and invalidation to generated endpoints
- `hooks.ts` - Re-exports all hooks for easy importing

## How It Works

1. **Base API**: The base API is defined in `index.ts` with minimal configuration
2. **Generated Endpoints**: Auto-generated files inject their endpoints into the base API
3. **Enhancement Layer**: `hooks.ts` uses `api.hooks()` to add cache management without modifying
   generated files
4. **Hook Exports**: All enhanced hooks are exported from `hooks.ts` and re-exported from `hooks.ts`

## Tag System

The following tags are used for cache management:

- `User` - User data and authentication
- `Friend` - Friend relationships and friend lists
- `FriendRequest` - Pending friend requests
- `Group` - Group information and lists
- `GroupMember` - Group membership data
- `Invitation` - Invitation data and lists

## Cache Invalidation Strategy

### Mutations that invalidate caches:

- **Login** → Invalidates all user-related data
- **Friend actions** → Invalidates friend lists and requests
- **Group actions** → Invalidates group lists and member data
- **Invitations** → Invalidates invitation lists

### Queries that provide tags:

- **Lists** → Provide both individual item tags and a LIST tag
- **Individual items** → Provide specific item tags
- **Suggested data** → Provide context-specific tags

## Usage

```typescript
import {
  useFriendsListQuery,
  useFriendsSendRequestMutation,
  useGroupsListQuery,
  useGroupsCreateMutation,
} from '../services/api/hooks';

function MyComponent() {
  // Queries with automatic caching
  const { data: friends, isLoading } = useFriendsListQuery();
  const { data: groups } = useGroupsListQuery();

  // Mutations with automatic cache invalidation
  const [sendRequest] = useFriendsSendRequestMutation();
  const [createGroup] = useGroupsCreateMutation();

  const handleSendRequest = async () => {
    await sendRequest({
      body: { email: 'friend@example.com', deliveryMethod: 'email' },
    });
    // Friend requests list will automatically refetch
  };

  const handleCreateGroup = async () => {
    await createGroup({
      body: { name: 'New Group', openGroup: false },
    });
    // Groups list will automatically refetch and show new group
  };
}
```

## Benefits

1. **Automatic Cache Management**: No manual cache invalidation needed
2. **Optimistic Updates**: UI updates immediately, with automatic rollback on errors
3. **Efficient Refetching**: Only affected queries refetch when data changes
4. **Type Safety**: Full TypeScript support from generated types
5. **Future-Proof**: Generated files can be updated without losing enhancements

## Adding New Endpoints

When new endpoints are generated:

1. The generated files will automatically include the new endpoints
2. Add tag configuration for new endpoints in `hooks.ts`
3. Export new hooks from `hooks.ts`
4. Re-export from `hooks.ts` if needed

## Cache Debugging

RTK Query DevTools will show:

- Which queries are cached
- When caches are invalidated
- Which tags are provided/invalidated
- Network requests and responses
