import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PlacesStackParamList } from '../LocationDetailsScreen';
import { Location } from '../../../services/api/types';
import Image from '../../../components/image/Image';

type LocationCardNavigationProp = NativeStackNavigationProp<
  PlacesStackParamList,
  'PlacesList'
>;

export function LocationCard({ location }: { location: Location }) {
  const navigation = useNavigation<LocationCardNavigationProp>();

  const handlePress = () => {
    navigation.navigate('LocationDetails', { locationId: location.id });
  };

  return (
    <TouchableOpacity
      className="mb-4 rounded-lg overflow-hidden"
      onPress={handlePress}
      activeOpacity={1}
    >
      <View className="h-40">
        <Image source={location.image || ''} />
        <View className="absolute bottom-0 left-0 right-0 bg-black/50 p-4">
          <Text className="text-white text-lg font-semibold">
            {location.name}
          </Text>
          {location.description && (
            <Text className="text-white/80 text-sm mt-1">
              {location.description}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
