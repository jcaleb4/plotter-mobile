import {
  GroupsListApiResponse,
  GroupsGetWithMembersApiResponse,
} from '../generated/groups';

export type Group = GroupsListApiResponse['groups'][number];
export type GroupWithMembers = GroupsGetWithMembersApiResponse;
export type GroupMember = GroupsGetWithMembersApiResponse['members'][number];
