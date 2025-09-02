import React from 'react';
import { View, Text, TouchableOpacity, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logoutAsync } from '../store/slices/auth/authSlice';

export default function ProfileScreen() {
  const user = useAppSelector(state => state.auth.user);
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          dispatch(logoutAsync());
        },
      },
    ]);
  };

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'google':
        return 'logo-google';
      case 'instagram':
        return 'logo-instagram';
      default:
        return 'person-circle';
    }
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case 'google':
        return '#4285F4';
      case 'instagram':
        return '#E4405F';
      default:
        return '#6B7280';
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 px-6 py-8">
        <Text className="text-3xl font-bold text-gray-800 mb-8">Profile</Text>

        <View className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <View className="items-center mb-6">
            <View className="w-24 h-24 bg-gray-200 rounded-full items-center justify-center mb-4">
              {user?.picture ? (
                <Image
                  source={{ uri: user.picture }}
                  className="w-24 h-24 rounded-full"
                />
              ) : (
                <Ionicons name="person" size={48} color="#6B7280" />
              )}
            </View>
            <Text className="text-2xl font-bold text-gray-800 mb-2">
              {user?.name}
            </Text>
            <Text className="text-lg text-gray-600">{user?.email}</Text>
          </View>

          <View className="border-t border-gray-100 pt-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-semibold text-gray-800">
                Account Provider
              </Text>
              <View className="flex-row items-center">
                <Ionicons
                  name={getProviderIcon(user?.provider || '')}
                  size={24}
                  color={getProviderColor(user?.provider || '')}
                />
                <Text className="ml-2 text-lg text-gray-600 capitalize">
                  {user?.provider}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-semibold text-gray-800">
                User ID
              </Text>
              <Text className="text-lg text-gray-600">{user?.id}</Text>
            </View>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <Text className="text-xl font-semibold text-gray-800 mb-4">
            App Settings
          </Text>

          <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#6B7280"
              />
              <Text className="ml-3 text-lg text-gray-700">Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="shield-outline" size={24} color="#6B7280" />
              <Text className="ml-3 text-lg text-gray-700">Privacy</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Ionicons name="help-circle-outline" size={24} color="#6B7280" />
              <Text className="ml-3 text-lg text-gray-700">Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500 rounded-2xl py-4 px-6 shadow-sm"
        >
          <View className="flex-row items-center justify-center">
            <Ionicons name="log-out-outline" size={24} color="#FFFFFF" />
            <Text className="ml-3 text-lg font-semibold text-white">
              Logout
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
