import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { PlaceResult } from '../types/chat';
import { formatPlaceRating, formatOpenStatus } from '../utils/eventHelpers';

interface PlaceCardProps {
  place: PlaceResult;
  onCreateEvent: () => void;
}

export default function PlaceCard({ place, onCreateEvent }: PlaceCardProps) {
  const ratingText = formatPlaceRating(place.rating, place.total_ratings);
  const openStatusText = formatOpenStatus(place.open_now);

  return (
    <View className="bg-white p-3 rounded-lg mt-2">
      <Text className="font-bold text-gray-800">{place.name}</Text>
      <Text className="text-sm text-gray-600">{place.address}</Text>

      {ratingText && (
        <Text className="text-sm text-yellow-600">{ratingText}</Text>
      )}

      {openStatusText && (
        <Text
          className={`text-sm ${place.open_now ? 'text-green-600' : 'text-red-600'}`}
        >
          {openStatusText}
        </Text>
      )}

      <TouchableOpacity
        className="bg-accent p-2 rounded mt-2"
        onPress={onCreateEvent}
      >
        <Text className="text-white text-center">Create Event Here</Text>
      </TouchableOpacity>
    </View>
  );
}
