import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useLocationsListQuery } from '../../services/api/hooks';
import { LocationCard } from './components/LocationCard';
import { PlacesNavigationProp } from './Places';

export function MyPlaces() {
  const navigation = useNavigation<PlacesNavigationProp>();
  const { data, isLoading, error } = useLocationsListQuery(
    {
      criteria: 'my',
      page: '1',
      limit: '10',
      search: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    },
    { refetchOnMountOrArgChange: true }
  );

  const handleAddPlace = () => {
    navigation.navigate('AddPlace');
  };

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    // Handle error silently or show user-friendly message
  }

  return (
    <View className="flex-1 px-4 pb-14">
      <View className="flex-row justify-end pb-4">
        <TouchableOpacity
          onPress={handleAddPlace}
          className="bg-primary rounded-full justify-center items-center flex-row gap-2 pl-3 pr-4 py-2"
        >
          <Ionicons name="add" size={16} color="white" />
          <Text className="text-white text-sm">Add Place</Text>
        </TouchableOpacity>
      </View>
      {data?.data.map(location => (
        <LocationCard key={location.id} location={location} />
      ))}
    </View>
  );
}
