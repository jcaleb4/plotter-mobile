import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import GroupsScreen from '../screens/groups/GroupsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CustomTabBar from '../components/CustomTabBar';
import PlacesNavigator from './PlacesNavigator';
import EventsNavigator from './EventsNavigator';
import { MainTabParamList } from './types';

const MainTab = createBottomTabNavigator<MainTabParamList>();

export default function MainNavigator() {
  return (
    <MainTab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <MainTab.Screen
        name="Events"
        component={EventsNavigator}
        options={{ tabBarLabel: 'Events' }}
      />
      <MainTab.Screen
        name="Groups"
        component={GroupsScreen}
        options={{ tabBarLabel: 'Groups' }}
      />
      <MainTab.Screen
        name="Places"
        component={PlacesNavigator}
        options={{ tabBarLabel: 'Places' }}
      />
      <MainTab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ tabBarLabel: 'Settings' }}
      />
    </MainTab.Navigator>
  );
}
