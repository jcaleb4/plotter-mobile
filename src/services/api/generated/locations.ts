import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    locationsList: build.query<LocationsListApiResponse, LocationsListApiArg>({
      query: queryArg => ({
        url: `/api/locations/`,
        params: {
          page: queryArg.page,
          limit: queryArg.limit,
          search: queryArg.search,
          sortBy: queryArg.sortBy,
          sortOrder: queryArg.sortOrder,
          includeInactive: queryArg.includeInactive,
          longitude: queryArg.longitude,
          latitude: queryArg.latitude,
          criteria: queryArg.criteria,
          maxDistance: queryArg.maxDistance,
        },
      }),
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
    }),
    getLocationById: build.query<
      GetLocationByIdApiResponse,
      GetLocationByIdApiArg
    >({
      query: queryArg => ({ url: `/api/locations/${queryArg.id}` }),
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
    }),
    deleteLocationById: build.mutation<
      DeleteLocationByIdApiResponse,
      DeleteLocationByIdApiArg
    >({
      query: queryArg => ({
        url: `/api/locations/${queryArg.id}`,
        method: 'DELETE',
      }),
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
    countLocations: build.query<
      CountLocationsApiResponse,
      CountLocationsApiArg
    >({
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
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as locationsApi };
export type LocationsListApiResponse = /** status 200 Default Response */ {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: {
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy?: string;
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    location?: {
      type: 'Point' | 'Polygon' | 'Circle';
      coordinates: number[];
    };
    metadata?: {
      displayOwner?: boolean;
      displayAddress?: boolean;
      displayLocation?: boolean;
      displayImage?: boolean;
      displayDescription?: boolean;
      displayName?: boolean;
      displayCreatedBy?: boolean;
      isPublic?: boolean;
      isPrivate?: boolean;
      isSearchable?: boolean;
      isShareable?: boolean;
      isVisible?: boolean;
      isActive?: boolean;
      isDeleted?: boolean;
      isArchived?: boolean;
      isFeatured?: boolean;
      isPopular?: boolean;
      isNew?: boolean;
      isVerified?: boolean;
      isApproved?: boolean;
      isRejected?: boolean;
      isPending?: boolean;
    };
    distance?: number;
  }[];
};
export type LocationsListApiArg = {
  page?: string;
  limit?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  includeInactive?: boolean;
  longitude?: number;
  latitude?: number;
  criteria?:
    | 'all'
    | 'my'
    | 'nearby'
    | 'featured'
    | 'verified'
    | 'active'
    | 'search';
  maxDistance?: number;
};
export type CreateLocationApiResponse = /** status 201 Default Response */ {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  name?: string;
  description?: string;
  image?: string;
  address?: string;
  location?: {
    type: 'Point' | 'Polygon' | 'Circle';
    coordinates: number[];
  };
  metadata?: {
    displayOwner?: boolean;
    displayAddress?: boolean;
    displayLocation?: boolean;
    displayImage?: boolean;
    displayDescription?: boolean;
    displayName?: boolean;
    displayCreatedBy?: boolean;
    isPublic?: boolean;
    isPrivate?: boolean;
    isSearchable?: boolean;
    isShareable?: boolean;
    isVisible?: boolean;
    isActive?: boolean;
    isDeleted?: boolean;
    isArchived?: boolean;
    isFeatured?: boolean;
    isPopular?: boolean;
    isNew?: boolean;
    isVerified?: boolean;
    isApproved?: boolean;
    isRejected?: boolean;
    isPending?: boolean;
  };
  distance?: number;
};
export type CreateLocationApiArg = {
  body: {
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    metadata?: {
      displayOwner?: boolean;
      displayAddress?: boolean;
      displayLocation?: boolean;
      displayImage?: boolean;
      displayDescription?: boolean;
      displayName?: boolean;
      displayCreatedBy?: boolean;
      isPublic?: boolean;
      isPrivate?: boolean;
      isSearchable?: boolean;
      isShareable?: boolean;
      isVisible?: boolean;
      isActive?: boolean;
      isDeleted?: boolean;
      isArchived?: boolean;
      isFeatured?: boolean;
      isPopular?: boolean;
      isNew?: boolean;
      isVerified?: boolean;
      isApproved?: boolean;
      isRejected?: boolean;
      isPending?: boolean;
    };
    longitude?: number;
    latitude?: number;
  };
};
export type GetLocationByIdApiResponse = /** status 200 Default Response */ {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  name?: string;
  description?: string;
  image?: string;
  address?: string;
  location?: {
    type: 'Point' | 'Polygon' | 'Circle';
    coordinates: number[];
  };
  metadata?: {
    displayOwner?: boolean;
    displayAddress?: boolean;
    displayLocation?: boolean;
    displayImage?: boolean;
    displayDescription?: boolean;
    displayName?: boolean;
    displayCreatedBy?: boolean;
    isPublic?: boolean;
    isPrivate?: boolean;
    isSearchable?: boolean;
    isShareable?: boolean;
    isVisible?: boolean;
    isActive?: boolean;
    isDeleted?: boolean;
    isArchived?: boolean;
    isFeatured?: boolean;
    isPopular?: boolean;
    isNew?: boolean;
    isVerified?: boolean;
    isApproved?: boolean;
    isRejected?: boolean;
    isPending?: boolean;
  };
  distance?: number;
};
export type GetLocationByIdApiArg = {
  id: string;
};
export type UpdateLocationByIdApiResponse = /** status 200 Default Response */ {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  name?: string;
  description?: string;
  image?: string;
  address?: string;
  location?: {
    type: 'Point' | 'Polygon' | 'Circle';
    coordinates: number[];
  };
  metadata?: {
    displayOwner?: boolean;
    displayAddress?: boolean;
    displayLocation?: boolean;
    displayImage?: boolean;
    displayDescription?: boolean;
    displayName?: boolean;
    displayCreatedBy?: boolean;
    isPublic?: boolean;
    isPrivate?: boolean;
    isSearchable?: boolean;
    isShareable?: boolean;
    isVisible?: boolean;
    isActive?: boolean;
    isDeleted?: boolean;
    isArchived?: boolean;
    isFeatured?: boolean;
    isPopular?: boolean;
    isNew?: boolean;
    isVerified?: boolean;
    isApproved?: boolean;
    isRejected?: boolean;
    isPending?: boolean;
  };
  distance?: number;
};
export type UpdateLocationByIdApiArg = {
  id: string;
  body: {
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    metadata?: {
      displayOwner?: boolean;
      displayAddress?: boolean;
      displayLocation?: boolean;
      displayImage?: boolean;
      displayDescription?: boolean;
      displayName?: boolean;
      displayCreatedBy?: boolean;
      isPublic?: boolean;
      isPrivate?: boolean;
      isSearchable?: boolean;
      isShareable?: boolean;
      isVisible?: boolean;
      isActive?: boolean;
      isDeleted?: boolean;
      isArchived?: boolean;
      isFeatured?: boolean;
      isPopular?: boolean;
      isNew?: boolean;
      isVerified?: boolean;
      isApproved?: boolean;
      isRejected?: boolean;
      isPending?: boolean;
    };
    longitude: number;
    latitude: number;
  };
};
export type DeleteLocationByIdApiResponse = /** status 200 Default Response */ {
  success: boolean;
  message: string;
};
export type DeleteLocationByIdApiArg = {
  id: string;
};
export type NearbyLocationsApiResponse = /** status 200 Default Response */ {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: {
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy?: string;
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    location?: {
      type: 'Point' | 'Polygon' | 'Circle';
      coordinates: number[];
    };
    metadata?: {
      displayOwner?: boolean;
      displayAddress?: boolean;
      displayLocation?: boolean;
      displayImage?: boolean;
      displayDescription?: boolean;
      displayName?: boolean;
      displayCreatedBy?: boolean;
      isPublic?: boolean;
      isPrivate?: boolean;
      isSearchable?: boolean;
      isShareable?: boolean;
      isVisible?: boolean;
      isActive?: boolean;
      isDeleted?: boolean;
      isArchived?: boolean;
      isFeatured?: boolean;
      isPopular?: boolean;
      isNew?: boolean;
      isVerified?: boolean;
      isApproved?: boolean;
      isRejected?: boolean;
      isPending?: boolean;
    };
    distance?: number;
  }[];
};
export type NearbyLocationsApiArg = {
  body: {
    longitude: number;
    latitude: number;
    maxDistance?: number;
    limit?: number;
    includeInactive?: boolean;
    page?: number;
  };
};
export type SearchLocationsApiResponse = /** status 200 Default Response */ {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: {
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy?: string;
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    location?: {
      type: 'Point' | 'Polygon' | 'Circle';
      coordinates: number[];
    };
    metadata?: {
      displayOwner?: boolean;
      displayAddress?: boolean;
      displayLocation?: boolean;
      displayImage?: boolean;
      displayDescription?: boolean;
      displayName?: boolean;
      displayCreatedBy?: boolean;
      isPublic?: boolean;
      isPrivate?: boolean;
      isSearchable?: boolean;
      isShareable?: boolean;
      isVisible?: boolean;
      isActive?: boolean;
      isDeleted?: boolean;
      isArchived?: boolean;
      isFeatured?: boolean;
      isPopular?: boolean;
      isNew?: boolean;
      isVerified?: boolean;
      isApproved?: boolean;
      isRejected?: boolean;
      isPending?: boolean;
    };
    distance?: number;
  }[];
};
export type SearchLocationsApiArg = {
  body: {
    page?: string;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    longitude: number;
    latitude: number;
    maxDistance?: number;
  };
};
export type CreateLocationsStatsApiResponse =
  /** status 200 Default Response */ {
    total: number;
    active: number;
    inactive: number;
    featured: number;
    verified: number;
    averageDistance: number;
  };
export type CreateLocationsStatsApiArg = {
  body: {
    longitude: number;
    latitude: number;
    radiusInMeters?: number;
  };
};
export type CountLocationsApiResponse = /** status 200 Default Response */ {
  count: number;
  criteria: string;
};
export type CountLocationsApiArg = {
  criteria?:
    | 'all'
    | 'my'
    | 'nearby'
    | 'featured'
    | 'verified'
    | 'active'
    | 'search';
  search?: string;
  longitude?: number;
  latitude?: number;
  maxDistance?: number;
  includeInactive?: boolean;
};
export const {
  useLocationsListQuery,
  useCreateLocationMutation,
  useGetLocationByIdQuery,
  useUpdateLocationByIdMutation,
  useDeleteLocationByIdMutation,
  useNearbyLocationsMutation,
  useSearchLocationsMutation,
  useCreateLocationsStatsMutation,
  useCountLocationsQuery,
} = injectedRtkApi;
