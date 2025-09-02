import { createApi } from '@reduxjs/toolkit/query/react';
import { baseConfigApi } from '../index';

// Import endpoint modules
import { authEndpoints } from './authEndpoints';
import { friendsEndpoints } from './friendsEndpoints';
import { groupsEndpoints } from './groupsEndpoints';
import { invitationsEndpoints } from './invitationsEndpoints';
import { usersEndpoints } from './usersEndpoints';
import { eventsEndpoints } from './eventsEndpoints';
import { locationsEndpoints } from './locationsEndpoints';
import { chatEndpoints } from './chatEndpoints';

// Import shared types
import { invalidationTags } from './types';
export type { TagTypes } from './types';

// Enhanced API with all endpoints and proper typing
export const enhancedApi = createApi({
  ...baseConfigApi,
  tagTypes: invalidationTags,
  endpoints: build => ({
    ...authEndpoints(build),
    ...friendsEndpoints(build),
    ...groupsEndpoints(build),
    ...invitationsEndpoints(build),
    ...usersEndpoints(build),
    ...eventsEndpoints(build),
    ...locationsEndpoints(build),
    ...chatEndpoints(build),
  }),
});

// Export all the hooks from the enhanced API
export const {
  // Auth hooks
  useInvitationsAcceptAuthenticatedMutation,

  // Friends hooks
  useGroupsAddFriendMutation,
  useGroupsGetSuggestedFriendsQuery,
  useFriendsSendRequestMutation,
  useFriendsAcceptRequestMutation,
  useFriendsDeclineRequestMutation,
  useFriendsListRequestsQuery,
  useFriendsListQuery,
  useFriendsRemoveMutation,
  useFriendsCountQuery,

  // Groups hooks
  useGroupsCreateMutation,
  useGroupsListQuery,
  useGroupsGetQuery,
  useGroupsUpdateMutation,
  useGroupsDeleteMutation,
  useGroupsGetWithMembersQuery,
  useGroupsUpdateMemberRoleMutation,
  useGroupsRemoveMemberMutation,
  useGroupsInviteMutation,
  useGroupsUpdateSettingsMutation,
  useGroupsCountQuery,

  // Invitations hooks
  useInvitationsAcceptQuery,
  useInvitationsGetDetailsQuery,
  useInvitationsListSentQuery,
  useInvitationsRevokeMutation,

  // Users hooks
  useUsersListMutation,

  // Events hooks
  useCountEventAttendeesQuery,
  useListEventAttendeesQuery,
  useAddEventAttendeeMutation,
  useGetEventAttendeeUsersQuery,
  useUpdateEventAttendeeMutation,
  useRemoveEventAttendeeMutation,
  useCountEventsQuery,
  useEventsListQuery,
  useCreateEventMutation,
  useGetEventByIdQuery,
  useUpdateEventMutation,
  useDeleteEventMutation,

  // Locations hooks
  useLocationsListQuery,
  useCreateLocationMutation,
  useGetLocationByIdQuery,
  useUpdateLocationByIdMutation,
  useDeleteLocationByIdMutation,
  useNearbyLocationsMutation,
  useSearchLocationsMutation,
  useCreateLocationsStatsMutation,
  useCountLocationsQuery,

  // Chat hooks
  useChatMutation,
  useGetPlaceDetailsMutation,

  // Utility hooks
  util: { getRunningQueriesThunk },
} = enhancedApi;

// Export the enhanced API as default for store configuration
export default enhancedApi;
