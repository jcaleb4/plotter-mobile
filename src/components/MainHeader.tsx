import React from 'react';
import { View, Text, Image } from 'react-native';
import { useUser } from '@clerk/clerk-expo';

export function MainHeader({ title }: { title: string }) {
  const { user } = useUser();
  return (
    <View className="flex-row justify-between items-center p-4 pt-10">
      <Text className="text-4xl font-bold text-gray-900">{title}</Text>
      <View className="flex-row items-center gap-2">
        <Text className="text-gray-600 text-lg font-bold">
          {user?.fullName}
        </Text>
        <Image
          source={{ uri: user?.imageUrl }}
          className="w-10 h-10 rounded-full bg-gray-200"
        />
      </View>
    </View>
  );
}
