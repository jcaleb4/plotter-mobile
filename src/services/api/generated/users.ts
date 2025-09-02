import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    getEventAttendeeUsers: build.query<
      GetEventAttendeeUsersApiResponse,
      GetEventAttendeeUsersApiArg
    >({
      query: queryArg => ({
        url: `/api/event-attendees/${queryArg.id}/attendees/users`,
      }),
    }),
    usersList: build.mutation<UsersListApiResponse, UsersListApiArg>({
      query: queryArg => ({
        url: `/api/users/`,
        method: 'POST',
        body: queryArg.body,
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as usersApi };
export type GetEventAttendeeUsersApiResponse =
  /** status 200 Default Response */ {
    users: {
      id: string;
      createdAt?: string;
      updatedAt?: string;
      email?: string;
      name?: string;
      picture?: string;
      googleId: string;
    }[];
    totalUsers: number;
    groups: {
      id: string;
      name: string;
      description?: string;
      createdBy: string;
      openGroup: boolean;
      createdAt?: string;
      updatedAt?: string;
    }[];
    totalGroups: number;
  };
export type GetEventAttendeeUsersApiArg = {
  id: string;
};
export type UsersListApiResponse = /** status 200 Default Response */ {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    email?: string;
    name?: string;
    picture?: string;
    googleId: string;
  }[];
};
export type UsersListApiArg = {
  body: {
    page?: string;
    limit?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  };
};
export const { useGetEventAttendeeUsersQuery, useUsersListMutation } =
  injectedRtkApi;
