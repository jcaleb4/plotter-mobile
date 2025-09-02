import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type {
  GroupsAddFriendApiResponse,
  GroupsAddFriendApiArg,
  GroupsGetSuggestedFriendsApiResponse,
  GroupsGetSuggestedFriendsApiArg,
  FriendsSendRequestApiResponse,
  FriendsSendRequestApiArg,
  FriendsAcceptRequestApiResponse,
  FriendsAcceptRequestApiArg,
  FriendsDeclineRequestApiResponse,
  FriendsDeclineRequestApiArg,
  FriendsListRequestsApiResponse,
  FriendsListRequestsApiArg,
  FriendsListApiResponse,
  FriendsListApiArg,
  FriendsRemoveApiResponse,
  FriendsRemoveApiArg,
  FriendsCountApiResponse,
  FriendsCountApiArg,
} from '../generated/friends';
import type { TagTypes } from './types';

export const friendsEndpoints = (build: EndpointBuilder<any, any, any>) => ({
  // Groups endpoints (friends-related)
  groupsAddFriend: build.mutation<
    GroupsAddFriendApiResponse,
    GroupsAddFriendApiArg
  >({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}/add-friend`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'GroupMember', id: `GROUP_${arg.groupId}` },
        { type: 'Group', id: 'COUNT' },
      ] as TagTypes[],
  }),
  groupsGetSuggestedFriends: build.query<
    GroupsGetSuggestedFriendsApiResponse,
    GroupsGetSuggestedFriendsApiArg
  >({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}/suggested-friends`,
    }),
    providesTags: (result, error, arg) => [
      { type: 'Friend', id: `SUGGESTED_${arg.groupId}` },
    ],
  }),
  // Friends endpoints
  friendsSendRequest: build.mutation<
    FriendsSendRequestApiResponse,
    FriendsSendRequestApiArg
  >({
    query: queryArg => ({
      url: `/api/friends/request`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [
      'FriendRequest',
      'Invitation',
      { type: 'Friend', id: 'COUNT' },
    ] as TagTypes[],
  }),
  friendsAcceptRequest: build.mutation<
    FriendsAcceptRequestApiResponse,
    FriendsAcceptRequestApiArg
  >({
    query: queryArg => ({
      url: `/api/friends/accept`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [
      'Friend',
      'FriendRequest',
      { type: 'Friend', id: 'COUNT' },
    ] as TagTypes[],
  }),
  friendsDeclineRequest: build.mutation<
    FriendsDeclineRequestApiResponse,
    FriendsDeclineRequestApiArg
  >({
    query: queryArg => ({
      url: `/api/friends/decline`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [
      'Friend',
      'FriendRequest',
      { type: 'Friend', id: 'COUNT' },
    ] as TagTypes[],
  }),
  friendsListRequests: build.query<
    FriendsListRequestsApiResponse,
    FriendsListRequestsApiArg
  >({
    query: () => ({ url: `/api/friends/requests` }),
    providesTags: ['FriendRequest'] as TagTypes[],
  }),
  friendsList: build.query<FriendsListApiResponse, FriendsListApiArg>({
    query: queryArg => ({
      url: `/api/friends/list`,
      params: {
        page: queryArg.page,
        limit: queryArg.limit,
        search: queryArg.search,
        sortBy: queryArg.sortBy,
        sortOrder: queryArg.sortOrder,
        status: queryArg.status,
      },
    }),
    providesTags: result =>
      result
        ? [
            ...result.data.map(({ id }: { id: string }) => ({
              type: 'Friend' as const,
              id,
            })),
            { type: 'Friend', id: 'LIST' },
          ]
        : [{ type: 'Friend', id: 'LIST' }],
  }),
  friendsRemove: build.mutation<FriendsRemoveApiResponse, FriendsRemoveApiArg>({
    query: queryArg => ({
      url: `/api/friends/remove/${queryArg.friendId}`,
      method: 'DELETE',
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Friend', id: arg.friendId },
        { type: 'Friend', id: 'LIST' },
        { type: 'Friend', id: 'COUNT' },
      ] as TagTypes[],
  }),
  friendsCount: build.query<FriendsCountApiResponse, FriendsCountApiArg>({
    query: queryArg => ({
      url: `/api/friends/count`,
      params: {
        status: queryArg.status,
      },
    }),
    providesTags: [{ type: 'Friend', id: 'COUNT' }] as TagTypes[],
  }),
});

export const friendsHooks = [
  'useGroupsAddFriendMutation',
  'useGroupsGetSuggestedFriendsQuery',
  'useFriendsSendRequestMutation',
  'useFriendsAcceptRequestMutation',
  'useFriendsDeclineRequestMutation',
  'useFriendsListRequestsQuery',
  'useFriendsListQuery',
  'useFriendsRemoveMutation',
  'useFriendsCountQuery',
] as const;
