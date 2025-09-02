import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type {
  LocationsListApiResponse,
  LocationsListApiArg,
  CreateLocationApiResponse,
  CreateLocationApiArg,
  GetLocationByIdApiResponse,
  GetLocationByIdApiArg,
  UpdateLocationByIdApiResponse,
  UpdateLocationByIdApiArg,
  DeleteLocationByIdApiResponse,
  DeleteLocationByIdApiArg,
  NearbyLocationsApiResponse,
  NearbyLocationsApiArg,
  SearchLocationsApiResponse,
  SearchLocationsApiArg,
  CreateLocationsStatsApiResponse,
  CreateLocationsStatsApiArg,
  CountLocationsApiResponse,
  CountLocationsApiArg,
} from '../generated/locations';
import type { TagTypes } from './types';

export const locationsEndpoints = (build: EndpointBuilder<any, any, any>) => ({
  // Locations endpoints
  locationsList: build.query<LocationsListApiResponse, LocationsListApiArg>({
    query: queryArg => ({
      url: `/api/locations/`,
      params: {
        ...queryArg,
      },
    }),
    providesTags: [{ type: 'Location', id: 'LIST' }] as TagTypes[],
  }),

  createLocation: build.mutation<
    CreateLocationApiResponse,
    CreateLocationApiArg
  >({
    query: queryArg => ({
      url: `/api/locations/`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [
      { type: 'Location', id: 'COUNT' },
      { type: 'Location', id: 'LIST' },
    ] as TagTypes[],
  }),

  getLocationById: build.query<
    GetLocationByIdApiResponse,
    GetLocationByIdApiArg
  >({
    query: queryArg => ({
      url: `/api/locations/${queryArg.id}`,
    }),
    providesTags: (result, error, arg) =>
      [{ type: 'Location', id: arg.id }] as TagTypes[],
  }),

  updateLocationById: build.mutation<
    UpdateLocationByIdApiResponse,
    UpdateLocationByIdApiArg
  >({
    query: queryArg => ({
      url: `/api/locations/${queryArg.id}`,
      method: 'PUT',
      body: queryArg.body,
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Location', id: arg.id },
        { type: 'Location', id: 'LIST' },
      ] as TagTypes[],
  }),

  deleteLocationById: build.mutation<
    DeleteLocationByIdApiResponse,
    DeleteLocationByIdApiArg
  >({
    query: queryArg => ({
      url: `/api/locations/${queryArg.id}`,
      method: 'DELETE',
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Location', id: arg.id },
        { type: 'Location', id: 'LIST' },
      ] as TagTypes[],
  }),
  nearbyLocations: build.mutation<
    NearbyLocationsApiResponse,
    NearbyLocationsApiArg
  >({
    query: queryArg => ({
      url: `/api/locations/nearby`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [{ type: 'Location', id: 'LIST' }] as TagTypes[],
  }),
  searchLocations: build.mutation<
    SearchLocationsApiResponse,
    SearchLocationsApiArg
  >({
    query: queryArg => ({
      url: `/api/locations/search`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [{ type: 'Location', id: 'LIST' }] as TagTypes[],
  }),
  createLocationsStats: build.mutation<
    CreateLocationsStatsApiResponse,
    CreateLocationsStatsApiArg
  >({
    query: queryArg => ({
      url: `/api/locations/stats`,
      method: 'POST',
      body: queryArg.body,
    }),
  }),
  countLocations: build.query<CountLocationsApiResponse, CountLocationsApiArg>({
    query: queryArg => ({
      url: `/api/locations/count`,
      params: {
        criteria: queryArg.criteria,
        search: queryArg.search,
        longitude: queryArg.longitude,
        latitude: queryArg.latitude,
        maxDistance: queryArg.maxDistance,
        includeInactive: queryArg.includeInactive,
      },
    }),
    providesTags: [{ type: 'Location', id: 'COUNT' }] as TagTypes[],
  }),
});

export const locationsHooks = [
  'useLocationsListQuery',
  'useCreateLocationMutation',
  'useGetLocationByIdQuery',
  'useUpdateLocationByIdMutation',
  'useDeleteLocationByIdMutation',
  'useNearbyLocationsMutation',
  'useSearchLocationsMutation',
  'useCreateLocationsStatsMutation',
  'useCountLocationsQuery',
] as const;
