import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import EventsScreen from '../screens/events/Events';
import EventDetailsScreen from '../screens/events/EventDetailsScreen';
import AddEventScreen from '../screens/events/AddEventScreen';
import LocationSelectorScreen from '../screens/events/LocationSelectorScreen';
import { EventsStackParamList } from './types';

const EventsStack = createNativeStackNavigator<EventsStackParamList>();

export default function EventsNavigator() {
  return (
    <EventsStack.Navigator screenOptions={{ headerShown: false }}>
      <EventsStack.Screen name="EventsList" component={EventsScreen} />
      <EventsStack.Screen name="EventDetails" component={EventDetailsScreen} />
      <EventsStack.Screen name="AddEvent" component={AddEventScreen} />
      <EventsStack.Screen
        name="LocationSelector"
        component={LocationSelectorScreen}
      />
    </EventsStack.Navigator>
  );
}
