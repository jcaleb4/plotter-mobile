import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Image, ActivityIndicator } from 'react-native';
import { User } from '../../../services/api/types';

interface UserCardProps {
  user: User;
  onSendRequest: (email: string) => void;
  isLoading: boolean;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  onSendRequest,
  isLoading,
}) => {
  const handleSendRequest = () => {
    if (user.id) {
      onSendRequest(user.id);
    } else {
      Alert.alert('Error', 'User id not available');
    }
  };

  return (
    <View className="flex-row items-center justify-between p-4 bg-white rounded-lg mb-2 shadow-sm">
      <View className="flex-row items-center flex-1">
        {user.picture ? (
          <Image
            source={{ uri: user.picture }}
            className="w-12 h-12 rounded-full mr-3"
          />
        ) : (
          <View className="w-12 h-12 rounded-full mr-3 bg-gray-300 items-center justify-center">
            <Text className="text-gray-600 font-semibold text-lg">
              {user.name?.charAt(0)?.toUpperCase() || '?'}
            </Text>
          </View>
        )}
        <View className="flex-1">
          <Text className="font-semibold text-gray-900">
            {user.name || 'Unknown'}
          </Text>
          <Text className="text-gray-600 text-sm">{user.email}</Text>
        </View>
      </View>
      <TouchableOpacity
        onPress={handleSendRequest}
        disabled={isLoading}
        className={`px-4 py-2 rounded-lg ${
          isLoading ? 'bg-gray-300' : 'bg-blue-500'
        }`}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color="white" />
        ) : (
          <Text className="text-white font-medium">Add Friend</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default UserCard;
