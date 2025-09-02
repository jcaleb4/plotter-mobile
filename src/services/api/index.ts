// Or from '@reduxjs/toolkit/query' if not using the auto-generated hooks
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getClerkInstance } from '@clerk/clerk-expo';

export const baseConfigApi = {
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.EXPO_PUBLIC_API_BASE_URL,
    // Add auth header using Clerk's getToken
    prepareHeaders: async headers => {
      try {
        const clerkInstance = getClerkInstance();
        const token = await clerkInstance.session?.getToken();
        // Get fresh token from Clerk
        // const token = clerkGetToken ? await clerkGetToken() : null;
        console.log('TOKEN = ', token);

        if (token) {
          headers.set('Authorization', `Bearer ${token}`);
        }
      } catch (error) {
        console.error('Failed to get token from Clerk:', error);
      }

      headers.set('content-type', 'application/json');
      return headers;
    },
  }),
  endpoints: () => ({}),
};
// initialize an empty api service that we'll inject endpoints into later as needed
export const api = createApi(baseConfigApi);

// Export with both names for compatibility
export const emptySplitApi = api;
