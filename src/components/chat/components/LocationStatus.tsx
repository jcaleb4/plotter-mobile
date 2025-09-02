import React from 'react';
import { View, Text } from 'react-native';

interface LocationStatusProps {
  loading: boolean;
}

export default function LocationStatus({ loading }: LocationStatusProps) {
  if (!loading) return null;

  return (
    <View className="bg-yellow-50 p-2 border-b border-yellow-200">
      <Text className="text-yellow-800 text-center text-sm">
        📍 Getting your location...
      </Text>
    </View>
  );
}
