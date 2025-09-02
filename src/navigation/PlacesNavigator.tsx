import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PlacesScreen from '../screens/places/Places';
import LocationDetailsScreen from '../screens/places/LocationDetailsScreen';
import AddPlaceScreen from '../screens/places/AddPlaceScreen';
import { PlacesStackParamList } from './types';

const PlacesStack = createNativeStackNavigator<PlacesStackParamList>();

export default function PlacesNavigator() {
  return (
    <PlacesStack.Navigator screenOptions={{ headerShown: false }}>
      <PlacesStack.Screen name="PlacesList" component={PlacesScreen} />
      <PlacesStack.Screen
        name="LocationDetails"
        component={LocationDetailsScreen}
      />
      <PlacesStack.Screen name="AddPlace" component={AddPlaceScreen} />
    </PlacesStack.Navigator>
  );
}
