import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    chat: build.mutation<ChatApiResponse, ChatApiArg>({
      query: queryArg => ({
        url: `/api/chat/`,
        method: 'POST',
        body: queryArg.body,
      }),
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
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as chatApi };
export type ChatApiResponse = /** status 200 Default Response */ {
  success: boolean;
  response?: string;
  type?: string;
  data?: any;
  location?: string;
  error?: string;
};
export type ChatApiArg = {
  body: {
    message: string;
    userLocation?: string;
  };
};
export type GetPlaceDetailsApiResponse = /** status 200 Default Response */ {
  success: boolean;
  data?: any;
  error?: string;
};
export type GetPlaceDetailsApiArg = {
  body: {
    placeId: string;
  };
};
export const { useChatMutation, useGetPlaceDetailsMutation } = injectedRtkApi;
