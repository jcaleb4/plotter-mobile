import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type {
  InvitationsAcceptApiResponse,
  InvitationsAcceptApiArg,
  InvitationsGetDetailsApiResponse,
  InvitationsGetDetailsApiArg,
  InvitationsListSentApiResponse,
  InvitationsListSentApiArg,
  InvitationsRevokeApiResponse,
  InvitationsRevokeApiArg,
} from '../generated/invitations';
import type { TagTypes } from './types';

export const invitationsEndpoints = (
  build: EndpointBuilder<any, any, any>
) => ({
  // Invitations endpoints
  invitationsAccept: build.query<
    InvitationsAcceptApiResponse,
    InvitationsAcceptApiArg
  >({
    query: queryArg => ({
      url: `/api/invitations/accept/${queryArg.token}`,
    }),
    providesTags: (result, error, arg) => [
      { type: 'Invitation', id: arg.token },
    ],
  }),
  invitationsGetDetails: build.query<
    InvitationsGetDetailsApiResponse,
    InvitationsGetDetailsApiArg
  >({
    query: queryArg => ({
      url: `/api/invitations/details/${queryArg.token}`,
    }),
    providesTags: (result, error, arg) => [
      { type: 'Invitation', id: arg.token },
    ],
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
    providesTags: result =>
      result
        ? [
            ...result.invitations.map(({ id }: { id: string }) => ({
              type: 'Invitation' as const,
              id,
            })),
            { type: 'Invitation', id: 'LIST' },
          ]
        : [{ type: 'Invitation', id: 'LIST' }],
  }),
  invitationsRevoke: build.mutation<
    InvitationsRevokeApiResponse,
    InvitationsRevokeApiArg
  >({
    query: queryArg => ({
      url: `/api/invitations/revoke/${queryArg.invitationId}`,
      method: 'POST',
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Invitation', id: arg.invitationId },
        { type: 'Invitation', id: 'LIST' },
      ] as TagTypes[],
  }),
});

export const invitationsHooks = [
  'useInvitationsAcceptQuery',
  'useInvitationsGetDetailsQuery',
  'useInvitationsListSentQuery',
  'useInvitationsRevokeMutation',
] as const;
