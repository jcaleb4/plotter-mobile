import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useLocationsListQuery } from '../../services/api/hooks';
import { EventsStackParamList } from '../../navigation/types';
import Image from '../../components/image/Image';

type LocationSelectorRouteProp = RouteProp<
  EventsStackParamList,
  'LocationSelector'
>;
type LocationSelectorNavigationProp = NativeStackNavigationProp<
  EventsStackParamList,
  'LocationSelector'
>;

interface LocationItem {
  id: string;
  name?: string;
  description?: string;
  image?: string;
  address?: string;
}

export default function LocationSelectorScreen() {
  const route = useRoute<LocationSelectorRouteProp>();
  const navigation = useNavigation<LocationSelectorNavigationProp>();
  const { selectedLocationIds = [] } = route.params || {};

  const [selectedLocations, setSelectedLocations] =
    useState<string[]>(selectedLocationIds);

  const {
    data: locationsData,
    isLoading,
    error,
  } = useLocationsListQuery({
    criteria: 'my',
    page: '1',
    limit: '50',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  useEffect(() => {
    setSelectedLocations(selectedLocationIds);
  }, [selectedLocationIds]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleLocationToggle = (locationId: string) => {
    setSelectedLocations(prev => {
      if (prev.includes(locationId)) {
        // Remove if already selected
        return prev.filter(id => id !== locationId);
      } else {
        // Add if not selected
        return [...prev, locationId];
      }
    });
  };

  const handleConfirmSelection = () => {
    if (selectedLocations.length === 0) {
      Alert.alert('No Selection', 'Please select at least one location.');
      return;
    }

    // Go back to the previous screen (AddEvent) with the selected locations
    // This will trigger the useEffect in AddEvent to update the form data
    navigation.navigate({
      name: 'AddEvent',
      params: { selectedLocationIds: selectedLocations },
      merge: true,
    });
  };

  const handleSelectAll = () => {
    if (!locationsData?.data) return;

    const allLocationIds = locationsData.data.map(location => location.id);
    setSelectedLocations(allLocationIds);
  };

  const handleClearAll = () => {
    setSelectedLocations([]);
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500">Loading locations...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !locationsData?.data) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500 mb-4">Failed to load locations</Text>
          <TouchableOpacity
            onPress={handleBack}
            className="bg-primary px-4 py-2 rounded-lg"
          >
            <Text className="text-white">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={handleBack} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold">Select Locations</Text>
        <View className="w-10" />
      </View>

      {/* Selection Controls */}
      <View className="flex-row justify-between items-center px-4 py-3 bg-gray-50 border-b border-gray-200">
        <Text className="text-gray-700">
          {selectedLocations.length} of {locationsData.data.length} selected
        </Text>
        <View className="flex-row gap-3">
          <TouchableOpacity
            onPress={handleSelectAll}
            className="px-3 py-1 border border-gray-300 rounded-md"
          >
            <Text className="text-gray-700 text-sm">Select All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleClearAll}
            className="px-3 py-1 border border-gray-300 rounded-md"
          >
            <Text className="text-gray-700 text-sm">Clear</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Locations List */}
      <ScrollView className="flex-1 px-4 py-4">
        {locationsData.data.length === 0 ? (
          <View className="flex-1 justify-center items-center py-20">
            <Ionicons name="location-outline" size={64} color="#9ca3af" />
            <Text className="text-gray-500 text-lg mt-4">
              No locations found
            </Text>
            <Text className="text-gray-400 text-center mt-2">
              Add some locations first to select them for events
            </Text>
          </View>
        ) : (
          locationsData.data.map((location: LocationItem) => {
            const isSelected = selectedLocations.includes(location.id);

            return (
              <TouchableOpacity
                key={location.id}
                onPress={() => handleLocationToggle(location.id)}
                className={`mb-4 rounded-lg border-2 ${
                  isSelected
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 bg-white'
                }`}
                activeOpacity={0.7}
              >
                <View className="flex-row">
                  {/* Location Image */}
                  <View className="w-20 h-20 rounded-l-lg overflow-hidden">
                    {location.image ? (
                      <Image source={location.image} />
                    ) : (
                      <View className="flex-1 bg-gray-200 justify-center items-center">
                        <Ionicons name="location" size={24} color="#9ca3af" />
                      </View>
                    )}
                  </View>

                  {/* Location Info */}
                  <View className="flex-1 p-4 justify-center">
                    <Text className="text-lg font-semibold text-gray-900 mb-1">
                      {location.name || 'Unnamed Location'}
                    </Text>
                    {location.description && (
                      <Text
                        className="text-gray-600 text-sm mb-1"
                        numberOfLines={2}
                      >
                        {location.description}
                      </Text>
                    )}
                    {location.address && (
                      <Text className="text-gray-500 text-xs" numberOfLines={1}>
                        📍 {location.address}
                      </Text>
                    )}
                  </View>

                  {/* Selection Indicator */}
                  <View className="justify-center items-center px-4">
                    <View
                      className={`w-6 h-6 rounded-full border-2 justify-center items-center ${
                        isSelected
                          ? 'border-primary bg-primary'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {isSelected && (
                        <Ionicons name="checkmark" size={16} color="white" />
                      )}
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Confirm Button */}
      {locationsData.data.length > 0 && (
        <View className="px-4 py-4 bg-white border-t border-gray-200">
          <TouchableOpacity
            className={`rounded-lg py-4 px-6 ${
              selectedLocations.length > 0 ? 'bg-primary' : 'bg-gray-300'
            }`}
            onPress={handleConfirmSelection}
            disabled={selectedLocations.length === 0}
          >
            <Text className="text-white text-center font-semibold text-lg">
              Confirm Selection ({selectedLocations.length})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
