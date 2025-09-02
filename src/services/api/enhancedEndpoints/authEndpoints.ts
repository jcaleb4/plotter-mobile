import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type {
  InvitationsAcceptAuthenticatedApiResponse,
  InvitationsAcceptAuthenticatedApiArg,
} from '../generated/auth';
import type { TagTypes } from './types';

export const authEndpoints = (build: EndpointBuilder<any, any, any>) => ({
  // Auth endpoints
  invitationsAcceptAuthenticated: build.mutation<
    InvitationsAcceptAuthenticatedApiResponse,
    InvitationsAcceptAuthenticatedApiArg
  >({
    query: queryArg => ({
      url: `/api/invitations/accept/${queryArg.token}`,
      method: 'POST',
    }),
    invalidatesTags: [
      'User',
      'Friend',
      'FriendRequest',
      'Group',
      'GroupMember',
      'Invitation',
      'Event',
      'Location',
    ] as TagTypes[],
  }),
});

export const authHooks = ['useInvitationsAcceptAuthenticatedMutation'] as const;
