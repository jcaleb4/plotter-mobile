import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
  Switch,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import {
  useGroupsCreateMutation,
  useGroupsAddFriendMutation,
  useFriendsListQuery,
} from '../../../services/api/hooks';
import { Friend } from '../../../services/api/types';

interface CreateGroupModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function CreateGroupModal({
  visible,
  onClose,
  onSuccess,
}: CreateGroupModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [openGroup, setOpenGroup] = useState(false);
  const [selectedFriends, setSelectedFriends] = useState<Set<string>>(
    new Set()
  );

  const [createGroup, { isLoading }] = useGroupsCreateMutation();
  const [addFriend] = useGroupsAddFriendMutation();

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

  const handleSubmit = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a group name');
      return;
    }

    try {
      const newGroup = await createGroup({
        body: {
          name: name.trim(),
          description: description.trim() || undefined,
          openGroup,
        },
      }).unwrap();

      // Add selected friends to the group
      if (selectedFriends.size > 0) {
        const addFriendPromises = Array.from(selectedFriends).map(friendId =>
          addFriend({
            groupId: newGroup.id,
            body: { friendId, role: 'participant' },
          }).unwrap()
        );

        try {
          await Promise.all(addFriendPromises);
        } catch {
          // If adding friends fails, still show success for group creation
          Alert.alert(
            'Group Created',
            'Group created successfully, but some friends could not be added. You can add them later.'
          );
          handleClose();
          onSuccess?.();
          return;
        }
      }

      const friendCount = selectedFriends.size;
      const message =
        friendCount > 0
          ? `Group created successfully with ${friendCount} friend${friendCount === 1 ? '' : 's'}!`
          : 'Group created successfully!';

      Alert.alert('Success', message);
      handleClose();
      onSuccess?.();
    } catch {
      Alert.alert('Error', 'Failed to create group. Please try again.');
    }
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    setOpenGroup(false);
    setSelectedFriends(new Set());
    onClose();
  };

  const handleToggleFriend = (friendId: string) => {
    const newSelected = new Set(selectedFriends);
    if (newSelected.has(friendId)) {
      newSelected.delete(friendId);
    } else {
      newSelected.add(friendId);
    }
    setSelectedFriends(newSelected);
  };

  const renderFriendItem = (friend: Friend) => {
    const isSelected = selectedFriends.has(friend.id);

    return (
      <TouchableOpacity
        key={friend.id}
        onPress={() => handleToggleFriend(friend.id)}
        className={`bg-white rounded-lg p-3 mb-2 border ${
          isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
        }`}
      >
        <View className="flex-row items-center">
          {friend.picture ? (
            <Image
              source={{ uri: friend.picture }}
              className="w-8 h-8 rounded-full mr-3"
            />
          ) : (
            <View className="w-8 h-8 rounded-full bg-gray-300 mr-3 items-center justify-center">
              <Text className="text-gray-600 font-semibold text-xs">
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
            className={`w-5 h-5 rounded-full border-2 ${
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

  const friends = friendsData?.data || [];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 bg-gray-50">
          {/* Header */}
          <View className="bg-white border-b border-gray-200 px-4 py-3">
            <View className="flex-row items-center justify-between">
              <TouchableOpacity onPress={handleClose}>
                <Text className="text-blue-500 text-lg">Cancel</Text>
              </TouchableOpacity>
              <Text className="text-lg font-semibold text-gray-800">
                Create Group
              </Text>
              <TouchableOpacity
                onPress={handleSubmit}
                disabled={isLoading || !name.trim()}
                className={`px-4 py-2 rounded-lg ${
                  isLoading || !name.trim() ? 'bg-gray-200' : 'bg-blue-500'
                }`}
              >
                <Text
                  className={`font-medium ${
                    isLoading || !name.trim() ? 'text-gray-400' : 'text-white'
                  }`}
                >
                  {isLoading
                    ? 'Creating...'
                    : `Create${selectedFriends.size > 0 ? ` (${selectedFriends.size})` : ''}`}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView className="flex-1 p-4">
            {/* Group Name */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Group Name *
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter group name"
                className="bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
                maxLength={50}
                autoFocus
              />
              <Text className="text-xs text-gray-500 mt-1">
                {name.length}/50 characters
              </Text>
            </View>

            {/* Description */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Describe your group..."
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                className="bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-800 h-24"
                maxLength={200}
              />
              <Text className="text-xs text-gray-500 mt-1">
                {description.length}/200 characters
              </Text>
            </View>

            {/* Group Type */}
            <View className="mb-6">
              <View className="bg-white rounded-lg p-4 border border-gray-200">
                <View className="flex-row items-center justify-between">
                  <View className="flex-1 mr-4">
                    <Text className="text-sm font-medium text-gray-700 mb-1">
                      Open Group
                    </Text>
                    <Text className="text-xs text-gray-500">
                      Anyone can join this group without an invitation
                    </Text>
                  </View>
                  <Switch
                    value={openGroup}
                    onValueChange={setOpenGroup}
                    trackColor={{ false: '#e5e7eb', true: '#3b82f6' }}
                    thumbColor={openGroup ? '#ffffff' : '#ffffff'}
                  />
                </View>
              </View>
            </View>

            {/* Friends Selection */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Add Friends (Optional)
              </Text>
              <Text className="text-xs text-gray-500 mb-3">
                Select friends to add to your group. You can add more later.
              </Text>

              {friendsLoading ? (
                <View className="bg-white rounded-lg p-4 border border-gray-200">
                  <Text className="text-gray-500 text-center">
                    Loading friends...
                  </Text>
                </View>
              ) : friends.length === 0 ? (
                <View className="bg-white rounded-lg p-4 border border-gray-200">
                  <Text className="text-gray-500 text-center">
                    No friends available to add
                  </Text>
                </View>
              ) : (
                <View className="max-h-48">
                  <ScrollView className="bg-gray-50 rounded-lg p-2 border border-gray-200">
                    {friends.map(renderFriendItem)}
                  </ScrollView>
                  {selectedFriends.size > 0 && (
                    <Text className="text-xs text-blue-600 mt-2">
                      {selectedFriends.size} friend
                      {selectedFriends.size === 1 ? '' : 's'} selected
                    </Text>
                  )}
                </View>
              )}
            </View>

            {/* Info Section */}
            <View className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <Text className="text-sm font-medium text-blue-800 mb-2">
                Group Settings
              </Text>
              <Text className="text-xs text-blue-600 leading-4">
                • You will be the group owner and can manage all settings{'\n'}•
                You can add more friends to the group after creation{'\n'}•{' '}
                {openGroup
                  ? 'Open groups are discoverable and anyone can join'
                  : 'Private groups require invitations to join'}
              </Text>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
