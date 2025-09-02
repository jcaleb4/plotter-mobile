import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    invitationsAccept: build.query<
      InvitationsAcceptApiResponse,
      InvitationsAcceptApiArg
    >({
      query: queryArg => ({
        url: `/api/invitations/accept/${queryArg.token}`,
      }),
    }),
    invitationsAcceptAuthenticated: build.mutation<
      InvitationsAcceptAuthenticatedApiResponse,
      InvitationsAcceptAuthenticatedApiArg
    >({
      query: queryArg => ({
        url: `/api/invitations/accept/${queryArg.token}`,
        method: 'POST',
      }),
    }),
    invitationsGetDetails: build.query<
      InvitationsGetDetailsApiResponse,
      InvitationsGetDetailsApiArg
    >({
      query: queryArg => ({
        url: `/api/invitations/details/${queryArg.token}`,
      }),
    }),
    invitationsListSent: build.query<
      InvitationsListSentApiResponse,
      InvitationsListSentApiArg
    >({
      query: queryArg => ({
        url: `/api/invitations/sent`,
        params: {
          type: queryArg['type'],
        },
      }),
    }),
    invitationsRevoke: build.mutation<
      InvitationsRevokeApiResponse,
      InvitationsRevokeApiArg
    >({
      query: queryArg => ({
        url: `/api/invitations/revoke/${queryArg.invitationId}`,
        method: 'POST',
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as invitationsApi };
export type InvitationsAcceptApiResponse = /** status 200 Default Response */ {
  message: string;
  inviter: {
    id: string;
    name: string;
    email: string;
  };
  requiresAuth: boolean;
  email?: string;
  type?: 'friend' | 'group';
  groupId?: string;
};
export type InvitationsAcceptApiArg = {
  token: string;
};
export type InvitationsAcceptAuthenticatedApiResponse =
  /** status 200 Default Response */ {
    message: string;
  };
export type InvitationsAcceptAuthenticatedApiArg = {
  token: string;
};
export type InvitationsGetDetailsApiResponse =
  /** status 200 Default Response */ {
    id: string;
    type: 'friend' | 'group';
    deliveryMethod: 'email' | 'sms' | 'direct_link';
    inviter: {
      id: string;
      name: string;
      email: string;
      picture?: string;
    };
    group?: {
      id: string;
      name: string;
      description?: string;
    };
    email?: string;
    phoneNumber?: string;
    expiresAt: string;
    createdAt: string;
    linkType?: 'single_use' | 'time_limited' | 'date_limited';
    useCount?: number;
    canUse?: boolean;
  };
export type InvitationsGetDetailsApiArg = {
  token: string;
};
export type InvitationsListSentApiResponse =
  /** status 200 Default Response */ {
    invitations: {
      id: string;
      email?: string;
      phoneNumber?: string;
      type: 'friend' | 'group';
      deliveryMethod: 'email' | 'sms' | 'direct_link';
      status: 'pending' | 'accepted' | 'expired' | 'revoked';
      group?: {
        id: string;
        name: string;
        description?: string;
      };
      useCount?: number;
      linkConfig?: {
        type: 'single_use' | 'time_limited' | 'date_limited';
        expiresAt?: string;
      };
      expiresAt: string;
      createdAt: string;
    }[];
  };
export type InvitationsListSentApiArg = {
  type?: 'friend' | 'group';
};
export type InvitationsRevokeApiResponse = /** status 200 Default Response */ {
  message: string;
};
export type InvitationsRevokeApiArg = {
  invitationId: string;
};
export const {
  useInvitationsAcceptQuery,
  useInvitationsAcceptAuthenticatedMutation,
  useInvitationsGetDetailsQuery,
  useInvitationsListSentQuery,
  useInvitationsRevokeMutation,
} = injectedRtkApi;
