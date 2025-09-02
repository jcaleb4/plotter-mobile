import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    friendsSendRequest: build.mutation<
      FriendsSendRequestApiResponse,
      FriendsSendRequestApiArg
    >({
      query: queryArg => ({
        url: `/api/friends/request`,
        method: 'POST',
        body: queryArg.body,
      }),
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
    }),
    friendsListRequests: build.query<
      FriendsListRequestsApiResponse,
      FriendsListRequestsApiArg
    >({
      query: () => ({ url: `/api/friends/requests` }),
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
    }),
    friendsRemove: build.mutation<
      FriendsRemoveApiResponse,
      FriendsRemoveApiArg
    >({
      query: queryArg => ({
        url: `/api/friends/remove/${queryArg.friendId}`,
        method: 'DELETE',
      }),
    }),
    friendsCount: build.query<FriendsCountApiResponse, FriendsCountApiArg>({
      query: queryArg => ({
        url: `/api/friends/count`,
        params: {
          status: queryArg.status,
        },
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
    groupsGetSuggestedFriends: build.query<
      GroupsGetSuggestedFriendsApiResponse,
      GroupsGetSuggestedFriendsApiArg
    >({
      query: queryArg => ({
        url: `/api/groups/${queryArg.groupId}/suggested-friends`,
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as friendsApi };
export type FriendsSendRequestApiResponse = /** status 200 Default Response */ {
  message: string;
  type: 'request' | 'invitation';
  invitationLink?: string;
  token?: string;
};
export type FriendsSendRequestApiArg = {
  body: {
    addresseeId: string;
    message?: string;
  };
};
export type FriendsAcceptRequestApiResponse =
  /** status 200 Default Response */ {
    message: string;
  };
export type FriendsAcceptRequestApiArg = {
  body: {
    friendshipId: string;
  };
};
export type FriendsDeclineRequestApiResponse =
  /** status 200 Default Response */ {
    message: string;
  };
export type FriendsDeclineRequestApiArg = {
  body: {
    friendshipId: string;
  };
};
export type FriendsListRequestsApiResponse =
  /** status 200 Default Response */ {
    requests: {
      id: string;
      requesterId: string;
      requester: {
        id: string;
        name: string;
        email: string;
        picture?: string;
      };
      createdAt: string;
    }[];
  };
export type FriendsListRequestsApiArg = void;
export type FriendsListApiResponse = /** status 200 Default Response */ {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: {
    id: string;
    name: string;
    email: string;
    picture?: string;
    friendsSince: string;
    status: 'pending' | 'accepted' | 'declined' | 'blocked';
    requesterId: string;
    addresseeId: string;
  }[];
};
export type FriendsListApiArg = {
  page?: string;
  limit?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  status?: 'pending' | 'accepted' | 'declined' | 'blocked';
};
export type FriendsRemoveApiResponse = /** status 200 Default Response */ {
  message: string;
};
export type FriendsRemoveApiArg = {
  friendId: string;
};
export type FriendsCountApiResponse = /** status 200 Default Response */ {
  count: number;
};
export type FriendsCountApiArg = {
  status?: 'accepted' | 'pending';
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
export const {
  useFriendsSendRequestMutation,
  useFriendsAcceptRequestMutation,
  useFriendsDeclineRequestMutation,
  useFriendsListRequestsQuery,
  useFriendsListQuery,
  useFriendsRemoveMutation,
  useFriendsCountQuery,
  useGroupsAddFriendMutation,
  useGroupsGetSuggestedFriendsQuery,
} = injectedRtkApi;
