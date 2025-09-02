import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type { UsersListApiResponse, UsersListApiArg } from '../generated/users';
import type { TagTypes } from './types';

export const usersEndpoints = (build: EndpointBuilder<any, any, any>) => ({
  // Users endpoints
  usersList: build.mutation<UsersListApiResponse, UsersListApiArg>({
    query: queryArg => ({
      url: `/api/users/`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [{ type: 'User', id: 'LIST' }] as TagTypes[],
  }),
});

export const usersHooks = ['useUsersListMutation'] as const;
