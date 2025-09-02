import { ConfigFile } from '@rtk-query/codegen-openapi';

const config: ConfigFile = {
  schemaFile: 'http://0.0.0.0:4001/documentation/json',
  apiFile: './src/services/api/index.ts',
  apiImport: 'api',
  hooks: true,
  outputFiles: {
    './src/services/api/generated/auth.ts': {
      exportName: 'authApi',
      filterEndpoints: [/auth/i],
    },
    './src/services/api/generated/users.ts': {
      exportName: 'usersApi',
      filterEndpoints: [/user/i],
    },
    './src/services/api/generated/groups.ts': {
      exportName: 'groupsApi',
      filterEndpoints: [/group/i],
    },
    './src/services/api/generated/friends.ts': {
      exportName: 'friendsApi',
      filterEndpoints: [/friend/i],
    },
    './src/services/api/generated/invitations.ts': {
      exportName: 'invitationsApi',
      filterEndpoints: [/invitation/i],
    },
    './src/services/api/generated/locations.ts': {
      exportName: 'locationsApi',
      filterEndpoints: [/location/i],
    },
    './src/services/api/generated/events.ts': {
      exportName: 'eventsApi',
      filterEndpoints: [/event/i],
    },
    './src/services/api/generated/chat.ts': {
      exportName: 'chatApi',
      filterEndpoints: [/chat/i, /placeDetails/i],
    },
  },
};

export default config;
