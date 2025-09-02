import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type {
  ChatApiResponse,
  ChatApiArg,
  GetPlaceDetailsApiResponse,
  GetPlaceDetailsApiArg,
} from '../generated/chat';

export const chatEndpoints = (build: EndpointBuilder<any, any, any>) => ({
  // Chat endpoints
  chat: build.mutation<ChatApiResponse, ChatApiArg>({
    query: queryArg => ({
      url: `/api/chat/`,
      method: 'POST',
      body: queryArg.body,
    }),
    // Chat doesn't need cache invalidation as it's a utility endpoint
  }),

  getPlaceDetails: build.mutation<
    GetPlaceDetailsApiResponse,
    GetPlaceDetailsApiArg
  >({
    query: queryArg => ({
      url: `/api/chat/place-details`,
      method: 'POST',
      body: queryArg.body,
    }),
    // Place details might relate to locations, so we could invalidate location cache if needed
    // but since this is just fetching details, no invalidation needed
  }),
});

export const chatHooks = [
  'useChatMutation',
  'useGetPlaceDetailsMutation',
] as const;
