import { EndpointBuilder } from '@reduxjs/toolkit/query/react';
import type {
  CountEventAttendeesApiResponse,
  CountEventAttendeesApiArg,
  ListEventAttendeesApiResponse,
  ListEventAttendeesApiArg,
  AddEventAttendeeApiResponse,
  AddEventAttendeeApiArg,
  GetEventAttendeeUsersApiResponse,
  GetEventAttendeeUsersApiArg,
  UpdateEventAttendeeApiResponse,
  UpdateEventAttendeeApiArg,
  RemoveEventAttendeeApiResponse,
  RemoveEventAttendeeApiArg,
  CountEventsApiResponse,
  CountEventsApiArg,
  EventsListApiResponse,
  EventsListApiArg,
  CreateEventApiResponse,
  CreateEventApiArg,
  GetEventByIdApiResponse,
  GetEventByIdApiArg,
  UpdateEventApiResponse,
  UpdateEventApiArg,
  DeleteEventApiResponse,
  DeleteEventApiArg,
} from '../generated/events';
import type { TagTypes } from './types';

export const eventsEndpoints = (build: EndpointBuilder<any, any, any>) => ({
  // Event Attendees endpoints
  countEventAttendees: build.query<
    CountEventAttendeesApiResponse,
    CountEventAttendeesApiArg
  >({
    query: queryArg => ({
      url: `/api/event-attendees/${queryArg.id}/attendees/count`,
      params: {
        type: queryArg.type,
        status: queryArg.status,
        role: queryArg.role,
      },
    }),
    providesTags: (result, error, arg) =>
      [{ type: 'Event', id: `${arg.id}-attendees-count` }] as TagTypes[],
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
        type: queryArg.type,
        status: queryArg.status,
        role: queryArg.role,
      },
    }),
    providesTags: (result, error, arg) =>
      [{ type: 'Event', id: `${arg.id}-attendees` }] as TagTypes[],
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
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Event', id: arg.id },
        { type: 'Event', id: `${arg.id}-attendees` },
        { type: 'Event', id: `${arg.id}-attendees-count` },
        { type: 'Event', id: 'LIST' },
      ] as TagTypes[],
  }),

  getEventAttendeeUsers: build.query<
    GetEventAttendeeUsersApiResponse,
    GetEventAttendeeUsersApiArg
  >({
    query: queryArg => ({
      url: `/api/event-attendees/${queryArg.id}/users`,
    }),
    providesTags: (result, error, arg) =>
      [{ type: 'Event', id: `${arg.id}-attendee-users` }] as TagTypes[],
  }),

  updateEventAttendee: build.mutation<
    UpdateEventAttendeeApiResponse,
    UpdateEventAttendeeApiArg
  >({
    query: queryArg => ({
      url: `/api/event-attendees/${queryArg.id}/attendees/${queryArg.attendeeId}`,
      method: 'PUT',
      body: queryArg.body,
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Event', id: arg.id },
        { type: 'Event', id: `${arg.id}-attendees` },
        { type: 'Event', id: `${arg.id}-attendees-count` },
        { type: 'Event', id: `${arg.id}-attendee-users` },
      ] as TagTypes[],
  }),

  removeEventAttendee: build.mutation<
    RemoveEventAttendeeApiResponse,
    RemoveEventAttendeeApiArg
  >({
    query: queryArg => ({
      url: `/api/event-attendees/${queryArg.id}/attendees/${queryArg.attendeeId}`,
      method: 'DELETE',
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Event', id: arg.id },
        { type: 'Event', id: `${arg.id}-attendees` },
        { type: 'Event', id: `${arg.id}-attendees-count` },
        { type: 'Event', id: `${arg.id}-attendee-users` },
        { type: 'Event', id: 'LIST' },
      ] as TagTypes[],
  }),

  // Events endpoints
  countEvents: build.query<CountEventsApiResponse, CountEventsApiArg>({
    query: queryArg => ({
      url: `/api/events/count`,
      params: {
        ...queryArg,
      },
    }),
    providesTags: [{ type: 'Event', id: 'COUNT' }] as TagTypes[],
  }),

  eventsList: build.query<EventsListApiResponse, EventsListApiArg>({
    query: queryArg => ({
      url: `/api/events/`,
      params: {
        ...queryArg,
      },
    }),
    providesTags: [{ type: 'Event', id: 'LIST' }] as TagTypes[],
  }),

  createEvent: build.mutation<CreateEventApiResponse, CreateEventApiArg>({
    query: queryArg => ({
      url: `/api/events/`,
      method: 'POST',
      body: queryArg.body,
    }),
    invalidatesTags: [
      { type: 'Event', id: 'LIST' },
      { type: 'Event', id: 'COUNT' },
    ] as TagTypes[],
  }),

  getEventById: build.query<GetEventByIdApiResponse, GetEventByIdApiArg>({
    query: queryArg => ({
      url: `/api/events/${queryArg.id}`,
    }),
    providesTags: (result, error, arg) =>
      [{ type: 'Event', id: arg.id }] as TagTypes[],
  }),

  updateEvent: build.mutation<UpdateEventApiResponse, UpdateEventApiArg>({
    query: queryArg => ({
      url: `/api/events/${queryArg.id}`,
      method: 'PUT',
      body: queryArg.body,
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Event', id: arg.id },
        { type: 'Event', id: 'LIST' },
        { type: 'Event', id: 'COUNT' },
      ] as TagTypes[],
  }),

  deleteEvent: build.mutation<DeleteEventApiResponse, DeleteEventApiArg>({
    query: queryArg => ({
      url: `/api/events/${queryArg.id}`,
      method: 'DELETE',
    }),
    invalidatesTags: (result, error, arg) =>
      [
        { type: 'Event', id: arg.id },
        { type: 'Event', id: 'LIST' },
        { type: 'Event', id: 'COUNT' },
      ] as TagTypes[],
  }),
});

export const eventsHooks = [
  'useCountEventAttendeesQuery',
  'useListEventAttendeesQuery',
  'useAddEventAttendeeMutation',
  'useGetEventAttendeeUsersQuery',
  'useUpdateEventAttendeeMutation',
  'useRemoveEventAttendeeMutation',
  'useCountEventsQuery',
  'useEventsListQuery',
  'useCreateEventMutation',
  'useGetEventByIdQuery',
  'useUpdateEventMutation',
  'useDeleteEventMutation',
] as const;
