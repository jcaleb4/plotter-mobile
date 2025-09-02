import React from 'react';
import { View } from 'react-native';
import { MainHeader } from '../../components/MainHeader';
import { Tabs } from '../../components/tabs/Tabs';
import { MyPlaces } from './MyPlaces';
import { ExplorePlaces } from './ExplorePlaces';
import { useCountLocationsQuery } from '../../services/api/hooks';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PlacesStackParamList } from '../../navigation/types';

export type PlacesNavigationProp =
  NativeStackNavigationProp<PlacesStackParamList>;

export default function PlacesScreen() {
  const { data: countMyLocationsData } = useCountLocationsQuery(
    {
      criteria: 'my',
    },
    { refetchOnMountOrArgChange: true }
  );
  const { data: countAllLocationsData } = useCountLocationsQuery(
    {
      criteria: 'all',
    },
    { refetchOnMountOrArgChange: true }
  );

  return (
    <View className="flex-1 bg-secondary">
      <MainHeader title="Places" />

      {/* Tab Navigation */}
      <View className="flex-1">
        <Tabs
          tabs={[
            {
              title: 'My Places',
              count: countMyLocationsData?.count || 0,
              content: <MyPlaces />,
            },
            {
              title: 'Explore',
              count: countAllLocationsData?.count || 0,
              content: <ExplorePlaces />,
            },
            {
              title: 'Favorites',
              count: 0,
              content: <ExplorePlaces />,
            },
          ]}
        />
      </View>
    </View>
  );
}
