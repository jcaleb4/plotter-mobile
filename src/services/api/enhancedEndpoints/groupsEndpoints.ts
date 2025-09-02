import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type {
  GroupsCreateApiResponse,
  GroupsCreateApiArg,
  GroupsListApiResponse,
  GroupsListApiArg,
  GroupsGetApiResponse,
  GroupsGetApiArg,
  GroupsUpdateApiResponse,
  GroupsUpdateApiArg,
  GroupsDeleteApiResponse,
  GroupsDeleteApiArg,
  GroupsGetWithMembersApiResponse,
  GroupsGetWithMembersApiArg,
  GroupsUpdateMemberRoleApiResponse,
  GroupsUpdateMemberRoleApiArg,
  GroupsRemoveMemberApiResponse,
  GroupsRemoveMemberApiArg,
  GroupsAddFriendApiResponse,
  GroupsAddFriendApiArg,
  GroupsInviteApiResponse,
  GroupsInviteApiArg,
  GroupsUpdateSettingsApiResponse,
  GroupsUpdateSettingsApiArg,
  GroupsGetSuggestedFriendsApiResponse,
  GroupsGetSuggestedFriendsApiArg,
  GroupsCountApiResponse,
  GroupsCountApiArg,
} from '../generated/groups';
import type { TagTypes } from './types';

export const groupsEndpoints = (build: EndpointBuilder<any, any, any>) => ({
  // Groups endpoints
  groupsCreate: build.mutation<GroupsCreateApiResponse, GroupsCreateApiArg>({
    query: queryArg => ({
      url: `/api/groups/`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [
      { type: 'Group', id: 'LIST' },
      { type: 'Group', id: 'COUNT' },
    ] as TagTypes[],
  }),
  groupsList: build.query<GroupsListApiResponse, GroupsListApiArg>({
    query: () => ({ url: `/api/groups/` }),
    providesTags: result =>
      result
        ? [
            ...result.groups.map(({ id }: { id: string }) => ({
              type: 'Group' as const,
              id,
            })),
            { type: 'Group', id: 'LIST' },
          ]
        : [{ type: 'Group', id: 'LIST' }],
  }),
  groupsGet: build.query<GroupsGetApiResponse, GroupsGetApiArg>({
    query: queryArg => ({ url: `/api/groups/${queryArg.groupId}` }),
    providesTags: (result, error, arg) => [{ type: 'Group', id: arg.groupId }],
  }),
  groupsUpdate: build.mutation<GroupsUpdateApiResponse, GroupsUpdateApiArg>({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}`,
      method: 'PATCH',
      body: queryArg.body,
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Group', id: arg.groupId },
        { type: 'Group', id: 'LIST' },
        { type: 'Group', id: 'COUNT' },
      ] as TagTypes[],
  }),
  groupsDelete: build.mutation<GroupsDeleteApiResponse, GroupsDeleteApiArg>({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}`,
      method: 'DELETE',
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Group', id: arg.groupId },
        { type: 'Group', id: 'LIST' },
        { type: 'Group', id: 'COUNT' },
        { type: 'GroupMember', id: `GROUP_${arg.groupId}` },
      ] as TagTypes[],
  }),
  groupsGetWithMembers: build.query<
    GroupsGetWithMembersApiResponse,
    GroupsGetWithMembersApiArg
  >({
    query: queryArg => ({ url: `/api/groups/${queryArg.groupId}/members` }),
    providesTags: (result, error, arg) => [
      { type: 'Group', id: arg.groupId },
      { type: 'GroupMember', id: `GROUP_${arg.groupId}` },
      ...(result?.members.map((member: { userId: string }) => ({
        type: 'GroupMember' as const,
        id: `${arg.groupId}_${member.userId}`,
      })) || []),
    ],
  }),
  groupsUpdateMemberRole: build.mutation<
    GroupsUpdateMemberRoleApiResponse,
    GroupsUpdateMemberRoleApiArg
  >({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}/members/${queryArg.userId}/role`,
      method: 'PATCH',
      body: queryArg.body,
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'GroupMember', id: `GROUP_${arg.groupId}` },
        { type: 'GroupMember', id: `${arg.groupId}_${arg.userId}` },
      ] as TagTypes[],
  }),
  groupsRemoveMember: build.mutation<
    GroupsRemoveMemberApiResponse,
    GroupsRemoveMemberApiArg
  >({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}/members/${queryArg.userId}`,
      method: 'DELETE',
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'GroupMember', id: `GROUP_${arg.groupId}` },
        { type: 'GroupMember', id: `${arg.groupId}_${arg.userId}` },
        { type: 'Group', id: 'COUNT' },
      ] as TagTypes[],
  }),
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
  groupsInvite: build.mutation<GroupsInviteApiResponse, GroupsInviteApiArg>({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}/invite`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: ['Invitation'] as TagTypes[],
  }),
  groupsUpdateSettings: build.mutation<
    GroupsUpdateSettingsApiResponse,
    GroupsUpdateSettingsApiArg
  >({
    query: queryArg => ({
      url: `/api/groups/${queryArg.groupId}/settings`,
      method: 'PATCH',
      body: queryArg.body,
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Group', id: arg.groupId },
        { type: 'Group', id: 'LIST' },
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
      { type: 'Group', id: arg.groupId },
      'Friend',
    ],
  }),
  groupsCount: build.query<GroupsCountApiResponse, GroupsCountApiArg>({
    query: () => ({ url: `/api/groups/count` }),
    providesTags: [{ type: 'Group', id: 'COUNT' }],
  }),
});

export const groupsHooks = [
  'useGroupsCreateMutation',
  'useGroupsListQuery',
  'useGroupsGetQuery',
  'useGroupsUpdateMutation',
  'useGroupsDeleteMutation',
  'useGroupsGetWithMembersQuery',
  'useGroupsUpdateMemberRoleMutation',
  'useGroupsRemoveMemberMutation',
  'useGroupsAddFriendMutation',
  'useGroupsInviteMutation',
  'useGroupsUpdateSettingsMutation',
  'useGroupsGetSuggestedFriendsQuery',
  'useGroupsCountQuery',
] as const;
