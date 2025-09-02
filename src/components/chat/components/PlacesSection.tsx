import React, { useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import PlaceCard from './PlaceCard';
import { PlaceResult } from '../types/chat';

interface PlacesSectionProps {
  places: PlaceResult[];
  onCreateEvent: (place: PlaceResult) => void;
}

export default function PlacesSection({
  places,
  onCreateEvent,
}: PlacesSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const INITIAL_DISPLAY_COUNT = 5;

  const displayedPlaces = showAll
    ? places
    : places.slice(0, INITIAL_DISPLAY_COUNT);
  const hasMorePlaces = places.length > INITIAL_DISPLAY_COUNT;

  return (
    <View className="mt-2">
      {displayedPlaces.map((place: PlaceResult, index: number) => (
        <PlaceCard
          key={index}
          place={place}
          onCreateEvent={() => onCreateEvent(place)}
        />
      ))}

      {hasMorePlaces && !showAll && (
        <TouchableOpacity
          className="bg-gray-200 p-2 rounded-lg mt-2"
          onPress={() => setShowAll(true)}
        >
          <Text className="text-gray-700 text-center">
            Show {places.length - INITIAL_DISPLAY_COUNT} more places
          </Text>
        </TouchableOpacity>
      )}

      {showAll && hasMorePlaces && (
        <TouchableOpacity
          className="bg-gray-200 p-2 rounded-lg mt-2"
          onPress={() => setShowAll(false)}
        >
          <Text className="text-gray-700 text-center">Show fewer places</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
