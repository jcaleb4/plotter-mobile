import React from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useGetLocationByIdQuery } from '../../services/api/hooks';

export type PlacesStackParamList = {
  PlacesList: undefined;
  LocationDetails: { locationId: string };
};

type LocationDetailsRouteProp = RouteProp<
  PlacesStackParamList,
  'LocationDetails'
>;
type LocationDetailsNavigationProp = NativeStackNavigationProp<
  PlacesStackParamList,
  'LocationDetails'
>;

export default function LocationDetailsScreen() {
  const route = useRoute<LocationDetailsRouteProp>();
  const navigation = useNavigation<LocationDetailsNavigationProp>();
  const { locationId } = route.params;
  const { data: location } = useGetLocationByIdQuery({ id: locationId });

  const handleBack = () => {
    navigation.goBack();
  };

  if (!location) {
    return <Text>Loading...</Text>;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Header Image */}
        {location.image ? (
          <ImageBackground
            source={{ uri: location.image }}
            className="h-80"
            resizeMode="cover"
          >
            <View className="flex-1 bg-black/20">
              <TouchableOpacity
                onPress={handleBack}
                className="absolute top-4 left-4 bg-white rounded-full p-2"
              >
                <Ionicons name="arrow-back" size={24} color="black" />
              </TouchableOpacity>

              <View className="flex-1 justify-end p-6">
                <Text className="text-white text-3xl font-bold mb-2">
                  {location.name}
                </Text>
                {location.address && (
                  <View className="flex-row items-center">
                    <Ionicons name="location-outline" size={16} color="white" />
                    <Text className="text-white/90 ml-1">
                      {location.address}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </ImageBackground>
        ) : (
          <View className="h-80 bg-gray-200 justify-center items-center">
            <TouchableOpacity
              onPress={handleBack}
              className="absolute top-4 left-4 bg-black/50 rounded-full p-2"
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>

            <Ionicons name="image-outline" size={64} color="#9CA3AF" />
            <Text className="text-gray-500 mt-2">No Image Available</Text>

            <View className="absolute bottom-6 left-6 right-6">
              <Text className="text-gray-800 text-3xl font-bold mb-2">
                {location.name}
              </Text>
              {location.address && (
                <View className="flex-row items-center">
                  <Ionicons name="location-outline" size={16} color="#6B7280" />
                  <Text className="text-gray-600 ml-1">{location.address}</Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Content */}
        <View className="p-6">
          {/* Description */}
          {location.description && (
            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-800 mb-2">
                Description
              </Text>
              <Text className="text-gray-600 leading-6">
                {location.description}
              </Text>
            </View>
          )}

          {/* Location Info */}
          {location.location && (
            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-800 mb-2">
                Location Details
              </Text>
              <View className="bg-gray-50 rounded-lg p-4">
                <View className="flex-row items-center mb-2">
                  <Ionicons name="navigate-outline" size={16} color="#6B7280" />
                  <Text className="text-gray-600 ml-2">
                    Type: {location.location.type}
                  </Text>
                </View>
                {location.location.coordinates &&
                  location.location.coordinates.length >= 2 && (
                    <View className="flex-row items-center">
                      <Ionicons
                        name="location-outline"
                        size={16}
                        color="#6B7280"
                      />
                      <Text className="text-gray-600 ml-2">
                        Coordinates:{' '}
                        {location.location.coordinates[1].toFixed(6)},{' '}
                        {location.location.coordinates[0].toFixed(6)}
                      </Text>
                    </View>
                  )}
              </View>
            </View>
          )}

          {/* Metadata */}
          {location.metadata && (
            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-800 mb-2">
                Properties
              </Text>
              <View className="bg-gray-50 rounded-lg p-4">
                {location.metadata.isPublic && (
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="globe-outline" size={16} color="#10B981" />
                    <Text className="text-green-600 ml-2">Public Location</Text>
                  </View>
                )}
                {location.metadata.isPrivate && (
                  <View className="flex-row items-center mb-2">
                    <Ionicons
                      name="lock-closed-outline"
                      size={16}
                      color="#EF4444"
                    />
                    <Text className="text-red-600 ml-2">Private Location</Text>
                  </View>
                )}
                {location.metadata.isFeatured && (
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="star-outline" size={16} color="#F59E0B" />
                    <Text className="text-yellow-600 ml-2">
                      Featured Location
                    </Text>
                  </View>
                )}
                {location.metadata.isSearchable && (
                  <View className="flex-row items-center">
                    <Ionicons name="search-outline" size={16} color="#6B7280" />
                    <Text className="text-gray-600 ml-2">Searchable</Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Created Info */}
          <View className="border-t border-gray-200 pt-4">
            <Text className="text-sm text-gray-500">
              Created: {new Date(location.createdAt).toLocaleDateString()}
            </Text>
            {location.updatedAt !== location.createdAt && (
              <Text className="text-sm text-gray-500 mt-1">
                Updated: {new Date(location.updatedAt).toLocaleDateString()}
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
