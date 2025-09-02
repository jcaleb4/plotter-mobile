import { api } from '../index';
const injectedRtkApi = api.injectEndpoints({
  endpoints: build => ({
    countEventAttendees: build.query<
      CountEventAttendeesApiResponse,
      CountEventAttendeesApiArg
    >({
      query: queryArg => ({
        url: `/api/event-attendees/${queryArg.id}/attendees/count`,
        params: {
          type: queryArg['type'],
          status: queryArg.status,
          role: queryArg.role,
        },
      }),
    }),
    listEventAttendees: build.query<
      ListEventAttendeesApiResponse,
      ListEventAttendeesApiArg
    >({
      query: queryArg => ({
        url: `/api/event-attendees/${queryArg.id}/attendees`,
        params: {
          page: queryArg.page,
          limit: queryArg.limit,
          search: queryArg.search,
          sortBy: queryArg.sortBy,
          sortOrder: queryArg.sortOrder,
          eventId: queryArg.eventId,
          userId: queryArg.userId,
          groupId: queryArg.groupId,
          type: queryArg['type'],
          status: queryArg.status,
          role: queryArg.role,
        },
      }),
    }),
    addEventAttendee: build.mutation<
      AddEventAttendeeApiResponse,
      AddEventAttendeeApiArg
    >({
      query: queryArg => ({
        url: `/api/event-attendees/${queryArg.id}/attendees`,
        method: 'POST',
        body: queryArg.body,
      }),
    }),
    getEventAttendeeUsers: build.query<
      GetEventAttendeeUsersApiResponse,
      GetEventAttendeeUsersApiArg
    >({
      query: queryArg => ({
        url: `/api/event-attendees/${queryArg.id}/attendees/users`,
      }),
    }),
    updateEventAttendee: build.mutation<
      UpdateEventAttendeeApiResponse,
      UpdateEventAttendeeApiArg
    >({
      query: queryArg => ({
        url: `/api/event-attendees/${queryArg.id}/attendees/${queryArg.attendeeId}`,
        method: 'PATCH',
        body: queryArg.body,
      }),
    }),
    removeEventAttendee: build.mutation<
      RemoveEventAttendeeApiResponse,
      RemoveEventAttendeeApiArg
    >({
      query: queryArg => ({
        url: `/api/event-attendees/${queryArg.id}/attendees/${queryArg.attendeeId}`,
        method: 'DELETE',
      }),
    }),
    countEvents: build.query<CountEventsApiResponse, CountEventsApiArg>({
      query: queryArg => ({
        url: `/api/events/count`,
        params: {
          status: queryArg.status,
          type: queryArg['type'],
          visibility: queryArg.visibility,
          startDateFrom: queryArg.startDateFrom,
          startDateTo: queryArg.startDateTo,
          endDateFrom: queryArg.endDateFrom,
          endDateTo: queryArg.endDateTo,
          userId: queryArg.userId,
          groupId: queryArg.groupId,
          locationId: queryArg.locationId,
          criteria: queryArg.criteria,
          createdBy: queryArg.createdBy,
          search: queryArg.search,
        },
      }),
    }),
    eventsList: build.query<EventsListApiResponse, EventsListApiArg>({
      query: queryArg => ({
        url: `/api/events/`,
        params: {
          page: queryArg.page,
          limit: queryArg.limit,
          search: queryArg.search,
          sortBy: queryArg.sortBy,
          sortOrder: queryArg.sortOrder,
          status: queryArg.status,
          type: queryArg['type'],
          visibility: queryArg.visibility,
          startDateFrom: queryArg.startDateFrom,
          startDateTo: queryArg.startDateTo,
          endDateFrom: queryArg.endDateFrom,
          endDateTo: queryArg.endDateTo,
          userId: queryArg.userId,
          groupId: queryArg.groupId,
          locationId: queryArg.locationId,
          criteria: queryArg.criteria,
          createdBy: queryArg.createdBy,
        },
      }),
    }),
    createEvent: build.mutation<CreateEventApiResponse, CreateEventApiArg>({
      query: queryArg => ({
        url: `/api/events/`,
        method: 'POST',
        body: queryArg.body,
      }),
    }),
    getEventById: build.query<GetEventByIdApiResponse, GetEventByIdApiArg>({
      query: queryArg => ({ url: `/api/events/${queryArg.id}` }),
    }),
    updateEvent: build.mutation<UpdateEventApiResponse, UpdateEventApiArg>({
      query: queryArg => ({
        url: `/api/events/${queryArg.id}`,
        method: 'PUT',
        body: queryArg.body,
      }),
    }),
    deleteEvent: build.mutation<DeleteEventApiResponse, DeleteEventApiArg>({
      query: queryArg => ({
        url: `/api/events/${queryArg.id}`,
        method: 'DELETE',
      }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as eventsApi };
export type CountEventAttendeesApiResponse =
  /** status 200 Default Response */ {
    total: number;
  };
export type CountEventAttendeesApiArg = {
  type?: 'user' | 'group';
  status?: 'invited' | 'confirmed' | 'declined' | 'maybe';
  role?: 'organizer' | 'participant' | 'moderator';
  id: string;
};
export type ListEventAttendeesApiResponse = /** status 200 Default Response */ {
  data: {
    id: string;
    eventId: string;
    userId?: string;
    groupId?: string;
    type: 'user' | 'group';
    status: 'invited' | 'confirmed' | 'declined' | 'maybe';
    role: 'organizer' | 'participant' | 'moderator';
    createdAt: string;
    updatedAt: string;
    attendees: {
      id: string;
      createdAt?: string;
      updatedAt?: string;
      email?: string;
      name?: string;
      picture?: string;
      googleId: string;
    }[];
  }[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
export type ListEventAttendeesApiArg = {
  page?: string;
  limit?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  eventId?: string;
  userId?: string;
  groupId?: string;
  type?: 'user' | 'group';
  status?: 'invited' | 'confirmed' | 'declined' | 'maybe';
  role?: 'organizer' | 'participant' | 'moderator';
  id: string;
};
export type AddEventAttendeeApiResponse = /** status 201 Default Response */ {
  id: string;
  eventId: string;
  userId?: string;
  groupId?: string;
  type: 'user' | 'group';
  status: 'invited' | 'confirmed' | 'declined' | 'maybe';
  role: 'organizer' | 'participant' | 'moderator';
  createdAt: string;
  updatedAt: string;
  attendees: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    email?: string;
    name?: string;
    picture?: string;
    googleId: string;
  }[];
};
export type AddEventAttendeeApiArg = {
  id: string;
  body: {
    userId?: string;
    groupId?: string;
    type: 'user' | 'group';
    status?: 'invited' | 'confirmed' | 'declined' | 'maybe';
    role?: 'organizer' | 'participant' | 'moderator';
  };
};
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
export type UpdateEventAttendeeApiResponse =
  /** status 200 Default Response */ {
    id: string;
    eventId: string;
    userId?: string;
    groupId?: string;
    type: 'user' | 'group';
    status: 'invited' | 'confirmed' | 'declined' | 'maybe';
    role: 'organizer' | 'participant' | 'moderator';
    createdAt: string;
    updatedAt: string;
    attendees: {
      id: string;
      createdAt?: string;
      updatedAt?: string;
      email?: string;
      name?: string;
      picture?: string;
      googleId: string;
    }[];
  };
export type UpdateEventAttendeeApiArg = {
  id: string;
  attendeeId: string;
  body: {
    status?: 'invited' | 'confirmed' | 'declined' | 'maybe';
    role?: 'organizer' | 'participant' | 'moderator';
  };
};
export type RemoveEventAttendeeApiResponse =
  /** status 200 Default Response */ {
    success: boolean;
    message: string;
  };
export type RemoveEventAttendeeApiArg = {
  id: string;
  attendeeId: string;
};
export type CountEventsApiResponse = /** status 200 Default Response */ {
  total: number;
};
export type CountEventsApiArg = {
  status?: 'pending' | 'confirmed' | 'cancelled';
  type?: 'public' | 'private';
  visibility?: 'public' | 'private';
  startDateFrom?: string;
  startDateTo?: string;
  endDateFrom?: string;
  endDateTo?: string;
  userId?: string;
  groupId?: string;
  locationId?: string;
  criteria?: 'public' | 'my' | 'friends' | 'search' | 'nearby';
  createdBy?: string;
  search?: string;
};
export type EventsListApiResponse = /** status 200 Default Response */ {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    createdBy: string;
    name: string;
    description: string;
    image?: string;
    startDate: string;
    endDate: string;
    locationIds: string[];
    userIds?: string[];
    groupIds?: string[];
    status: 'pending' | 'confirmed' | 'cancelled';
    type: 'public' | 'private';
    visibility: 'public' | 'private';
    locations?: {
      id: string;
      createdAt?: string;
      updatedAt?: string;
      createdBy: string;
      name?: string;
      description?: string;
      image?: string;
      address?: string;
      location?: {
        type: string;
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
    }[];
    users?: {
      id: string;
      createdAt?: string;
      updatedAt?: string;
      email?: string;
      name?: string;
      picture?: string;
      googleId: string;
    }[];
    groups?: {
      id: string;
      name: string;
      description?: string;
      createdBy: string;
      openGroup: boolean;
      createdAt?: string;
      updatedAt?: string;
    }[];
    isGroupPlanning?: boolean;
  }[];
};
export type EventsListApiArg = {
  page?: string;
  limit?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  status?: 'pending' | 'confirmed' | 'cancelled';
  type?: 'public' | 'private';
  visibility?: 'public' | 'private';
  startDateFrom?: string;
  startDateTo?: string;
  endDateFrom?: string;
  endDateTo?: string;
  userId?: string;
  groupId?: string;
  locationId?: string;
  criteria?: 'public' | 'my' | 'friends' | 'search' | 'nearby';
  createdBy?: string;
};
export type CreateEventApiResponse = /** status 201 Default Response */ {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy: string;
  name: string;
  description: string;
  image?: string;
  startDate: string;
  endDate: string;
  locationIds: string[];
  userIds?: string[];
  groupIds?: string[];
  status: 'pending' | 'confirmed' | 'cancelled';
  type: 'public' | 'private';
  visibility: 'public' | 'private';
  locations?: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    createdBy: string;
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    location?: {
      type: string;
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
  }[];
  users?: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    email?: string;
    name?: string;
    picture?: string;
    googleId: string;
  }[];
  groups?: {
    id: string;
    name: string;
    description?: string;
    createdBy: string;
    openGroup: boolean;
    createdAt?: string;
    updatedAt?: string;
  }[];
  isGroupPlanning?: boolean;
};
export type CreateEventApiArg = {
  body: {
    name: string;
    description: string;
    image?: string;
    startDate: string;
    endDate: string;
    locationIds: string[];
    userIds?: string[];
    groupIds?: string[];
    status?: 'pending' | 'confirmed' | 'cancelled';
    type?: 'public' | 'private';
    visibility?: 'public' | 'private';
    isGroupPlanning?: boolean;
  };
};
export type GetEventByIdApiResponse = /** status 200 Default Response */ {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy: string;
  name: string;
  description: string;
  image?: string;
  startDate: string;
  endDate: string;
  locationIds: string[];
  userIds?: string[];
  groupIds?: string[];
  status: 'pending' | 'confirmed' | 'cancelled';
  type: 'public' | 'private';
  visibility: 'public' | 'private';
  locations?: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    createdBy: string;
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    location?: {
      type: string;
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
  }[];
  users?: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    email?: string;
    name?: string;
    picture?: string;
    googleId: string;
  }[];
  groups?: {
    id: string;
    name: string;
    description?: string;
    createdBy: string;
    openGroup: boolean;
    createdAt?: string;
    updatedAt?: string;
  }[];
  isGroupPlanning?: boolean;
};
export type GetEventByIdApiArg = {
  id: string;
};
export type UpdateEventApiResponse = /** status 200 Default Response */ {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy: string;
  name: string;
  description: string;
  image?: string;
  startDate: string;
  endDate: string;
  locationIds: string[];
  userIds?: string[];
  groupIds?: string[];
  status: 'pending' | 'confirmed' | 'cancelled';
  type: 'public' | 'private';
  visibility: 'public' | 'private';
  locations?: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    createdBy: string;
    name?: string;
    description?: string;
    image?: string;
    address?: string;
    location?: {
      type: string;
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
  }[];
  users?: {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    email?: string;
    name?: string;
    picture?: string;
    googleId: string;
  }[];
  groups?: {
    id: string;
    name: string;
    description?: string;
    createdBy: string;
    openGroup: boolean;
    createdAt?: string;
    updatedAt?: string;
  }[];
  isGroupPlanning?: boolean;
};
export type UpdateEventApiArg = {
  id: string;
  body: {
    name?: string;
    description?: string;
    image?: string;
    startDate?: string;
    endDate?: string;
    locationIds?: string[];
    userIds?: string[];
    groupIds?: string[];
    status?: 'pending' | 'confirmed' | 'cancelled';
    type?: 'public' | 'private';
    visibility?: 'public' | 'private';
    isGroupPlanning?: boolean;
  };
};
export type DeleteEventApiResponse = /** status 200 Default Response */ {
  success: boolean;
  message: string;
};
export type DeleteEventApiArg = {
  id: string;
};
export const {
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
} = injectedRtkApi;
