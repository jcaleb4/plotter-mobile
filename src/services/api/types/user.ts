import { UsersListApiResponse } from '../generated/users';

export type User = UsersListApiResponse['data'][number];
