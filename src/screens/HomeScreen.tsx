import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useAppSelector } from '../store/hooks';

export default function HomeScreen() {
  const user = useAppSelector(state => state.auth.user);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          <View className="mb-8">
            <Text className="text-3xl font-bold text-gray-800 mb-2">
              Welcome back, {user?.name}! 👋
            </Text>
            <Text className="text-lg text-gray-600">
              You're logged in with {user?.provider}
            </Text>
          </View>

          <View className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <View className="flex-row items-center mb-4">
              <Ionicons name="sparkles" size={24} color="#3B82F6" />
              <Text className="text-xl font-semibold text-gray-800 ml-3">
                Getting Started
              </Text>
            </View>
            <Text className="text-gray-600 leading-6">
              This is your main dashboard. Here you can access all the features
              of the app. Navigate to your profile to see your account details.
            </Text>
          </View>

          <View className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <View className="flex-row items-center mb-4">
              <Ionicons name="rocket" size={24} color="#10B981" />
              <Text className="text-xl font-semibold text-gray-800 ml-3">
                Features
              </Text>
            </View>
            <View className="space-y-3">
              <View className="flex-row items-center">
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text className="text-gray-600 ml-3">
                  Redux Toolkit for state management
                </Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text className="text-gray-600 ml-3">
                  React Navigation for routing
                </Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text className="text-gray-600 ml-3">
                  RTK Query for API calls
                </Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text className="text-gray-600 ml-3">
                  Google & Instagram authentication
                </Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                <Text className="text-gray-600 ml-3">
                  Tailwind CSS (NativeWind) styling
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 shadow-sm">
            <View className="flex-row items-center mb-4">
              <Ionicons name="code-slash" size={24} color="#FFFFFF" />
              <Text className="text-xl font-semibold text-white ml-3">
                Built with
              </Text>
            </View>
            <Text className="text-white opacity-90 leading-6">
              React Native, Expo, TypeScript, Redux Toolkit, React Navigation,
              and NativeWind for a modern, scalable mobile app architecture.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
