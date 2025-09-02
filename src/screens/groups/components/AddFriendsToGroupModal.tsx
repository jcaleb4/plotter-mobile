import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import {
  useFriendsListQuery,
  useGroupsAddFriendMutation,
} from '../../../services/api/hooks';
import { Friend, Group } from '../../../services/api/types';

interface AddFriendsToGroupModalProps {
  visible: boolean;
  group: Group | null;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function AddFriendsToGroupModal({
  visible,
  group,
  onClose,
  onSuccess,
}: AddFriendsToGroupModalProps) {
  const [selectedFriends, setSelectedFriends] = useState<Set<string>>(
    new Set()
  );

  // Get user's friends
  const { data: friendsData, isLoading: friendsLoading } = useFriendsListQuery(
    {
      page: '1',
      limit: '50',
      sortBy: 'name',
      sortOrder: 'asc',
      status: 'accepted',
    },
    { skip: !visible }
  );

  const [addFriend, { isLoading: addingFriend }] = useGroupsAddFriendMutation();

  useEffect(() => {
    if (!visible) {
      setSelectedFriends(new Set());
    }
  }, [visible]);

  const handleToggleFriend = (friendId: string) => {
    const newSelected = new Set(selectedFriends);
    if (newSelected.has(friendId)) {
      newSelected.delete(friendId);
    } else {
      newSelected.add(friendId);
    }
    setSelectedFriends(newSelected);
  };

  const handleAddFriends = async () => {
    if (!group || selectedFriends.size === 0) return;

    try {
      // Add friends one by one
      const promises = Array.from(selectedFriends).map(friendId =>
        addFriend({
          groupId: group.id,
          body: { friendId, role: 'participant' },
        }).unwrap()
      );

      await Promise.all(promises);

      Alert.alert(
        'Success',
        `Added ${selectedFriends.size} friend${selectedFriends.size === 1 ? '' : 's'} to ${group.name}!`
      );

      setSelectedFriends(new Set());
      onSuccess?.();
      onClose();
    } catch {
      Alert.alert(
        'Error',
        'Failed to add some friends to the group. Please try again.'
      );
    }
  };

  const renderFriendItem = (friend: Friend) => {
    const isSelected = selectedFriends.has(friend.id);

    return (
      <TouchableOpacity
        key={friend.id}
        onPress={() => handleToggleFriend(friend.id)}
        className={`bg-white rounded-lg p-4 mb-2 border ${
          isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
        }`}
      >
        <View className="flex-row items-center">
          {friend.picture ? (
            <Image
              source={{ uri: friend.picture }}
              className="w-10 h-10 rounded-full mr-3"
            />
          ) : (
            <View className="w-10 h-10 rounded-full bg-gray-300 mr-3 items-center justify-center">
              <Text className="text-gray-600 font-semibold">
                {friend.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
          <View className="flex-1">
            <Text className="text-sm font-medium text-gray-800">
              {friend.name}
            </Text>
            <Text className="text-xs text-gray-500">{friend.email}</Text>
          </View>
          <View
            className={`w-6 h-6 rounded-full border-2 ${
              isSelected ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
            } items-center justify-center`}
          >
            {isSelected && (
              <Text className="text-white text-xs font-bold">✓</Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // Use suggested friends if available, otherwise fall back to all friends
  const availableFriends = friendsData?.data || [];
  const isLoading = friendsLoading;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-gray-50">
        {/* Header */}
        <View className="bg-white border-b border-gray-200 px-4 py-3">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity onPress={onClose}>
              <Text className="text-blue-500 text-lg">Cancel</Text>
            </TouchableOpacity>
            <Text className="text-lg font-semibold text-gray-800">
              Add Friends to {group?.name}
            </Text>
            <TouchableOpacity
              onPress={handleAddFriends}
              disabled={addingFriend || selectedFriends.size === 0}
              className={`px-4 py-2 rounded-lg ${
                addingFriend || selectedFriends.size === 0
                  ? 'bg-gray-200'
                  : 'bg-blue-500'
              }`}
            >
              <Text
                className={`font-medium ${
                  addingFriend || selectedFriends.size === 0
                    ? 'text-gray-400'
                    : 'text-white'
                }`}
              >
                {addingFriend ? 'Adding...' : `Add (${selectedFriends.size})`}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <ScrollView className="flex-1 p-4">
          {isLoading ? (
            <View className="flex-1 items-center justify-center py-8">
              <Text className="text-gray-500">Loading friends...</Text>
            </View>
          ) : availableFriends.length === 0 ? (
            <View className="flex-1 items-center justify-center py-8">
              <Text className="text-gray-500 text-lg mb-2">
                No friends available
              </Text>
            </View>
          ) : (
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-4">
                Select friends to add to the group:
              </Text>
              {availableFriends.map(friend => renderFriendItem(friend))}
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}
