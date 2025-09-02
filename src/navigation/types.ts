export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type PlacesStackParamList = {
  PlacesList: undefined;
  LocationDetails: { locationId: string };
  AddPlace: undefined;
};

export type EventsStackParamList = {
  EventsList: undefined;
  EventDetails: { eventId: string };
  AddEvent: { selectedLocationIds?: string[] };
  LocationSelector: { selectedLocationIds?: string[] };
};

export type MainTabParamList = {
  Events: undefined;
  Groups: undefined;
  Places: undefined;
  Settings: undefined;
};
