// Define tag types for reference
export type TagTypes =
  | 'User'
  | 'Friend'
  | 'FriendRequest'
  | 'Group'
  | 'GroupMember'
  | 'Invitation'
  | 'Event'
  | 'Location'
  | 'Chat'
  | { type: string; id: string };

export const invalidationTags = [
  'User',
  'Friend',
  'FriendRequest',
  'Group',
  'GroupMember',
  'Invitation',
  'Event',
  'Location',
  'Chat',
] as const;
