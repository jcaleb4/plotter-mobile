import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth, useUser } from '@clerk/clerk-expo';

export default function SettingsScreen() {
  const { signOut } = useAuth();
  const { user } = useUser();

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4">
        <Text className="text-2xl font-bold text-gray-900 mb-6">Settings</Text>

        {/* User Settings */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            User Settings
          </Text>

          <TouchableOpacity className="py-3 border-b border-gray-200">
            <Text className="text-gray-700">Profile Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity className="py-3 border-b border-gray-200">
            <Text className="text-gray-700">Privacy Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity className="py-3">
            <Text className="text-gray-700">Notification Preferences</Text>
          </TouchableOpacity>
        </View>

        {/* App Settings */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            App Settings
          </Text>

          <TouchableOpacity className="py-3 border-b border-gray-200">
            <Text className="text-gray-700">Theme</Text>
          </TouchableOpacity>

          <TouchableOpacity className="py-3 border-b border-gray-200">
            <Text className="text-gray-700">Language</Text>
          </TouchableOpacity>

          <TouchableOpacity className="py-3">
            <Text className="text-gray-700">Location Services</Text>
          </TouchableOpacity>
        </View>

        {/* Support */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">User</Text>

          <TouchableOpacity className="py-3 border-b border-gray-200">
            <Text className="text-gray-700">
              {user?.emailAddresses[0].emailAddress}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="py-3 border-b border-gray-200">
            <Text className="text-gray-700">{user?.fullName}</Text>
          </TouchableOpacity>

          <TouchableOpacity className="py-3">
            <Text className="text-gray-700">{user?.id}</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity
          className="bg-red-500 rounded-lg p-4 mb-4"
          onPress={() => signOut()}
        >
          <Text className="text-white text-center font-semibold">Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
