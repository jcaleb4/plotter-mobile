import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFriendsListQuery } from '../../../services/api/hooks';
import { Friend } from '../../../services/api/types';

interface FriendsSelectorProps {
  selectedFriendIds: string[];
  onSelectionChange: (friendIds: string[]) => void;
  onClose: () => void;
}

export default function FriendsSelector({
  selectedFriendIds,
  onSelectionChange,
  onClose,
}: FriendsSelectorProps) {
  const [searchText, setSearchText] = useState('');

  const { data: friendsData, isLoading } = useFriendsListQuery({
    page: '1',
    limit: '50',
    sortBy: 'name',
    sortOrder: 'asc',
    status: 'accepted',
    search: searchText || undefined,
  });

  const friends = friendsData?.data || [];

  const handleToggleFriend = (friendId: string) => {
    const isSelected = selectedFriendIds.includes(friendId);
    if (isSelected) {
      onSelectionChange(selectedFriendIds.filter(id => id !== friendId));
    } else {
      onSelectionChange([...selectedFriendIds, friendId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedFriendIds.length === friends.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(friends.map(friend => friend.id));
    }
  };

  const renderFriendItem = (friend: Friend) => {
    const isSelected = selectedFriendIds.includes(friend.id);

    return (
      <TouchableOpacity
        key={friend.id}
        onPress={() => handleToggleFriend(friend.id)}
        className={`flex-row items-center p-4 border-b border-gray-100 ${
          isSelected ? 'bg-blue-50' : 'bg-white'
        }`}
      >
        {/* Profile Picture */}
        {friend.picture ? (
          <Image
            source={{ uri: friend.picture }}
            className="w-12 h-12 rounded-full mr-3"
          />
        ) : (
          <View className="w-12 h-12 rounded-full bg-gray-300 mr-3 items-center justify-center">
            <Text className="text-gray-600 font-semibold text-lg">
              {friend.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}

        {/* Friend Info */}
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-800">
            {friend.name}
          </Text>
          <Text className="text-sm text-gray-500">{friend.email}</Text>
        </View>

        {/* Selection Indicator */}
        <View
          className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
            isSelected
              ? 'bg-blue-500 border-blue-500'
              : 'border-gray-300 bg-white'
          }`}
        >
          {isSelected && <Ionicons name="checkmark" size={16} color="white" />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={onClose} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold">Select Friends</Text>
        <TouchableOpacity
          onPress={handleSelectAll}
          className="px-3 py-1 rounded-lg bg-blue-100"
        >
          <Text className="text-blue-600 font-medium text-sm">
            {selectedFriendIds.length === friends.length ? 'None' : 'All'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <View className="flex-row items-center bg-white rounded-lg px-3 py-2 border border-gray-300">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 ml-2 text-gray-900"
            placeholder="Search friends..."
            value={searchText}
            onChangeText={setSearchText}
            autoCapitalize="none"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={20} color="#6b7280" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Selection Summary */}
      {selectedFriendIds.length > 0 && (
        <View className="px-4 py-3 bg-blue-50 border-b border-blue-200">
          <Text className="text-blue-700 font-medium">
            {selectedFriendIds.length} friend
            {selectedFriendIds.length === 1 ? '' : 's'} selected
          </Text>
        </View>
      )}

      {/* Friends List */}
      <ScrollView className="flex-1">
        {isLoading ? (
          <View className="flex-1 items-center justify-center py-8">
            <Text className="text-gray-500">Loading friends...</Text>
          </View>
        ) : friends.length === 0 ? (
          <View className="flex-1 items-center justify-center py-8">
            <Ionicons name="people-outline" size={48} color="#9ca3af" />
            <Text className="text-gray-500 text-lg mb-2 mt-4">
              {searchText ? 'No friends found' : 'No friends yet'}
            </Text>
            <Text className="text-gray-400 text-center px-8">
              {searchText
                ? 'Try adjusting your search terms'
                : 'Add friends to invite them to your events!'}
            </Text>
          </View>
        ) : (
          friends.map(renderFriendItem)
        )}
      </ScrollView>

      {/* Done Button */}
      <View className="px-4 py-3 bg-white border-t border-gray-200">
        <TouchableOpacity
          onPress={onClose}
          className="bg-blue-500 rounded-lg py-3 px-6"
        >
          <Text className="text-white text-center font-semibold text-lg">
            Done ({selectedFriendIds.length} selected)
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
