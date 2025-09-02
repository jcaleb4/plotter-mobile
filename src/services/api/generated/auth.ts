import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    invitationsAcceptAuthenticated: build.mutation<
      InvitationsAcceptAuthenticatedApiResponse,
      InvitationsAcceptAuthenticatedApiArg
    >({
      query: queryArg => ({
        url: `/api/invitations/accept/${queryArg.token}`,
        method: 'POST',
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as authApi };
export type InvitationsAcceptAuthenticatedApiResponse =
  /** status 200 Default Response */ {
    message: string;
  };
export type InvitationsAcceptAuthenticatedApiArg = {
  token: string;
};
export const { useInvitationsAcceptAuthenticatedMutation } = injectedRtkApi;
