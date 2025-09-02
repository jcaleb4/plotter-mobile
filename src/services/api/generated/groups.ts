import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    groupsCreate: build.mutation<GroupsCreateApiResponse, GroupsCreateApiArg>({
      query: queryArg => ({
        url: `/api/groups/`,
        method: 'POST',
        body: queryArg.body,
      }),
    }),
    groupsList: build.query<GroupsListApiResponse, GroupsListApiArg>({
      query: () => ({ url: `/api/groups/` }),
    }),
    groupsGet: build.query<GroupsGetApiResponse, GroupsGetApiArg>({
      query: queryArg => ({ url: `/api/groups/${queryArg.groupId}` }),
    }),
    groupsUpdate: build.mutation<GroupsUpdateApiResponse, GroupsUpdateApiArg>({
      query: queryArg => ({
        url: `/api/groups/${queryArg.groupId}`,
        method: 'PATCH',
        body: queryArg.body,
      }),
    }),
    groupsDelete: build.mutation<GroupsDeleteApiResponse, GroupsDeleteApiArg>({
      query: queryArg => ({
        url: `/api/groups/${queryArg.groupId}`,
        method: 'DELETE',
      }),
    }),
    groupsGetWithMembers: build.query<
      GroupsGetWithMembersApiResponse,
      GroupsGetWithMembersApiArg
    >({
      query: queryArg => ({ url: `/api/groups/${queryArg.groupId}/members` }),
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
    }),
    groupsRemoveMember: build.mutation<
      GroupsRemoveMemberApiResponse,
      GroupsRemoveMemberApiArg
    >({
      query: queryArg => ({
        url: `/api/groups/${queryArg.groupId}/members/${queryArg.userId}`,
        method: 'DELETE',
      }),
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
    }),
    groupsInvite: build.mutation<GroupsInviteApiResponse, GroupsInviteApiArg>({
      query: queryArg => ({
        url: `/api/groups/${queryArg.groupId}/invite`,
        method: 'POST',
        body: queryArg.body,
      }),
    }),
    groupsGetSuggestedFriends: build.query<
      GroupsGetSuggestedFriendsApiResponse,
      GroupsGetSuggestedFriendsApiArg
    >({
      query: queryArg => ({
        url: `/api/groups/${queryArg.groupId}/suggested-friends`,
      }),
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
    }),
    groupsCount: build.query<GroupsCountApiResponse, GroupsCountApiArg>({
      query: () => ({ url: `/api/groups/count` }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as groupsApi };
export type GroupsCreateApiResponse = /** status 201 Default Response */ {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  openGroup: boolean;
  createdAt?: string;
  updatedAt?: string;
};
export type GroupsCreateApiArg = {
  body: {
    name: string;
    description?: string;
    openGroup?: boolean;
  };
};
export type GroupsListApiResponse = /** status 200 Default Response */ {
  groups: {
    id: string;
    name: string;
    description?: string;
    createdBy: string;
    openGroup: boolean;
    createdAt?: string;
    updatedAt?: string;
    memberCount: number;
    userRole: 'owner' | 'admin' | 'participant';
  }[];
};
export type GroupsListApiArg = void;
export type GroupsGetApiResponse = /** status 200 Default Response */ {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  openGroup: boolean;
  createdAt?: string;
  updatedAt?: string;
};
export type GroupsGetApiArg = {
  groupId: string;
};
export type GroupsUpdateApiResponse = /** status 200 Default Response */ {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  openGroup: boolean;
  createdAt?: string;
  updatedAt?: string;
};
export type GroupsUpdateApiArg = {
  groupId: string;
  body: {
    name?: string;
    description?: string;
  };
};
export type GroupsDeleteApiResponse = /** status 200 Default Response */ {
  message?: string;
};
export type GroupsDeleteApiArg = {
  groupId: string;
};
export type GroupsGetWithMembersApiResponse =
  /** status 200 Default Response */ {
    id: string;
    name: string;
    description?: string;
    createdBy: string;
    openGroup: boolean;
    createdAt?: string;
    updatedAt?: string;
    members: {
      userId: string;
      email: string;
      name: string;
      picture?: string;
      role: 'owner' | 'admin' | 'participant';
      joinedAt: string;
    }[];
  };
export type GroupsGetWithMembersApiArg = {
  groupId: string;
};
export type GroupsUpdateMemberRoleApiResponse =
  /** status 200 Default Response */ {
    message: string;
  };
export type GroupsUpdateMemberRoleApiArg = {
  groupId: string;
  userId: string;
  body: {
    role: 'admin' | 'participant';
  };
};
export type GroupsRemoveMemberApiResponse = /** status 200 Default Response */ {
  message: string;
};
export type GroupsRemoveMemberApiArg = {
  groupId: string;
  userId: string;
};
export type GroupsAddFriendApiResponse = /** status 200 Default Response */ {
  message: string;
};
export type GroupsAddFriendApiArg = {
  groupId: string;
  body: {
    friendId: string;
    role?: 'participant' | 'admin';
  };
};
export type GroupsInviteApiResponse = /** status 200 Default Response */ {
  message: string;
  type: 'invitation';
  invitationLink?: string;
  token?: string;
};
export type GroupsInviteApiArg = {
  groupId: string;
  body: {
    email?: string;
    phoneNumber?: string;
    deliveryMethod: 'email' | 'sms' | 'direct_link';
    linkConfig?: {
      type: 'single_use' | 'time_limited' | 'date_limited';
      expiresAt?: string;
    };
    role?: 'participant' | 'admin';
  };
};
export type GroupsGetSuggestedFriendsApiResponse =
  /** status 200 Default Response */ {
    suggestedFriends: {
      id: string;
      name: string;
      email: string;
      picture?: string;
    }[];
  };
export type GroupsGetSuggestedFriendsApiArg = {
  groupId: string;
};
export type GroupsUpdateSettingsApiResponse =
  /** status 200 Default Response */ {
    message: string;
    openGroup: boolean;
  };
export type GroupsUpdateSettingsApiArg = {
  groupId: string;
  body: {
    openGroup: boolean;
  };
};
export type GroupsCountApiResponse = /** status 200 Default Response */ {
  count: number;
};
export type GroupsCountApiArg = void;
export const {
  useGroupsCreateMutation,
  useGroupsListQuery,
  useGroupsGetQuery,
  useGroupsUpdateMutation,
  useGroupsDeleteMutation,
  useGroupsGetWithMembersQuery,
  useGroupsUpdateMemberRoleMutation,
  useGroupsRemoveMemberMutation,
  useGroupsAddFriendMutation,
  useGroupsInviteMutation,
  useGroupsGetSuggestedFriendsQuery,
  useGroupsUpdateSettingsMutation,
  useGroupsCountQuery,
} = injectedRtkApi;
