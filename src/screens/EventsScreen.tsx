import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { MainHeader } from '../components/MainHeader';

export default function EventsScreen() {
  return (
    <ScrollView className="flex-1 bg-blue-200">
      <MainHeader title="Events" />
      <View className="p-4">
        {/* My Events */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-2">
            My Events
          </Text>
          <Text className="text-gray-600">
            Events you're attending or have created
          </Text>
        </View>

        {/* Discover Events */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-2">
            Discover Events
          </Text>
          <Text className="text-gray-600">
            Find interesting events in your area
          </Text>
        </View>

        {/* Create Event */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-2">
            Create Event
          </Text>
          <Text className="text-gray-600">
            Organize your own events and invite others
          </Text>
        </View>

        {/* Event Categories */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-2">
            Event Categories
          </Text>
          <Text className="text-gray-600">
            Browse events by category: Music, Sports, Food, etc.
          </Text>
        </View>

        {/* Upcoming Events */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-2">
            Upcoming Events
          </Text>
          <Text className="text-gray-600">
            Events happening soon in your area
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
