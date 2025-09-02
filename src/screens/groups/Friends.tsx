import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Image,
} from 'react-native';
import {
  useFriendsListQuery,
  useFriendsAcceptRequestMutation,
  useFriendsDeclineRequestMutation,
  useFriendsRemoveMutation,
} from '../../services/api/hooks';
import { Friend } from '../../services/api/types';
import { parseTimestamp } from '../../utils/time';
import { useAppSelector } from '../../store/hooks';

type TabType = 'friends' | 'requests';

export default function Friends() {
  const [activeTab, setActiveTab] = useState<TabType>('friends');
  // const [refreshing, setRefreshing] = useState(false);
  const user = useAppSelector(state => state.auth.user);

  // API hooks
  const {
    data: friendsData,
    isLoading: friendsLoading,
    refetch: refetchFriends,
  } = useFriendsListQuery(
    {
      page: '1',
      limit: '10',
      sortBy: 'name',
      sortOrder: 'asc',
      status: 'accepted',
    },
    { refetchOnMountOrArgChange: true }
  );

  const {
    data: requestsData,
    isLoading: requestsLoading,
    refetch: refetchRequests,
  } = useFriendsListQuery(
    {
      page: '1',
      limit: '10',
      sortBy: 'name',
      sortOrder: 'asc',
      status: 'pending',
    },
    { refetchOnMountOrArgChange: true }
  );

  const [acceptRequest] = useFriendsAcceptRequestMutation();
  const [declineRequest] = useFriendsDeclineRequestMutation();
  const [removeFriend] = useFriendsRemoveMutation();

  const handleRefresh = async () => {
    // setRefreshing(true);
    try {
      await Promise.all([refetchFriends(), refetchRequests()]);
    } finally {
      // setRefreshing(false);
    }
  };

  const handleAcceptRequest = async (friendshipId: string) => {
    try {
      await acceptRequest({ body: { friendshipId } }).unwrap();
      Alert.alert('Success', 'Friend request accepted!');
    } catch {
      Alert.alert('Error', 'Failed to accept friend request');
    }
  };

  const handleDeclineRequest = async (friendshipId: string) => {
    Alert.alert(
      'Decline Request',
      'Are you sure you want to decline this friend request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Decline',
          style: 'destructive',
          onPress: async () => {
            try {
              await declineRequest({ body: { friendshipId } }).unwrap();
              Alert.alert('Success', 'Friend request declined');
            } catch {
              Alert.alert('Error', 'Failed to decline friend request');
            }
          },
        },
      ]
    );
  };

  const handleRemoveFriend = async (friendId: string, friendName: string) => {
    Alert.alert(
      'Remove Friend',
      `Are you sure you want to remove ${friendName} from your friends?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeFriend({ friendId }).unwrap();
              Alert.alert('Success', 'Friend removed successfully');
            } catch {
              Alert.alert('Error', 'Failed to remove friend');
            }
          },
        },
      ]
    );
  };

  const renderFriendCard = (friend: Friend) => (
    <View key={friend.id} className="bg-white rounded-lg p-4 mb-3 shadow-sm">
      <View className="flex-row items-center">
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
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-800">
            {friend.name}
          </Text>
          <Text className="text-sm text-gray-500">{friend.email}</Text>
          {friend.friendsSince && (
            <Text className="text-xs text-gray-400 mt-1">
              Friends since {new Date(friend.friendsSince).toLocaleDateString()}
            </Text>
          )}
        </View>
        <TouchableOpacity
          onPress={() => handleRemoveFriend(friend.id, friend.name)}
          className="bg-red-100 px-3 py-2 rounded-lg"
        >
          <Text className="text-red-600 text-sm font-medium">Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderRequestCard = (request: Friend) => {
    const isUserRequest = request.requesterId === user?.id;

    return (
      <View key={request.id} className="bg-white rounded-lg p-4 mb-3 shadow-sm">
        <View className="flex-row items-center">
          {request.picture ? (
            <Image
              source={{ uri: request.picture }}
              className="w-12 h-12 rounded-full mr-3"
            />
          ) : (
            <View className="w-12 h-12 rounded-full bg-gray-300 mr-3 items-center justify-center">
              <Text className="text-gray-600 font-semibold text-lg">
                {request.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
          <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-800">
              {request.name}
            </Text>
            <Text className="text-sm text-gray-500">{request.email}</Text>
            <Text className="text-xs text-gray-400 mt-1">
              {parseTimestamp(request.friendsSince).date}
            </Text>
          </View>
          {isUserRequest ? (
            <View className="flex-row space-x-2">
              <TouchableOpacity
                onPress={() => handleAcceptRequest(request.id)}
                className="bg-red-100 px-3 py-2 rounded-lg"
              >
                <Text className="text-red-600 text-sm font-medium">
                  Cancel Request
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="flex-row space-x-2">
              <TouchableOpacity
                onPress={() => handleAcceptRequest(request.id)}
                className="bg-green-100 px-3 py-2 rounded-lg"
              >
                <Text className="text-green-600 text-sm font-medium">
                  Accept
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDeclineRequest(request.id)}
                className="bg-red-100 px-3 py-2 rounded-lg"
              >
                <Text className="text-red-600 text-sm font-medium">
                  Decline
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  const friends = friendsData?.data || [];
  const requests = requestsData?.data || [];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Tab Navigation */}
      <View className="flex-row bg-white border-b border-gray-200">
        <TouchableOpacity
          onPress={() => setActiveTab('friends')}
          className={`flex-1 py-4 items-center ${
            activeTab === 'friends'
              ? 'border-b-2 border-blue-500'
              : 'border-b-2 border-transparent'
          }`}
        >
          <Text
            className={`font-semibold ${
              activeTab === 'friends' ? 'text-blue-500' : 'text-gray-500'
            }`}
          >
            Friends ({friends.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('requests')}
          className={`flex-1 py-4 items-center ${
            activeTab === 'requests'
              ? 'border-b-2 border-blue-500'
              : 'border-b-2 border-transparent'
          }`}
        >
          <Text
            className={`font-semibold ${
              activeTab === 'requests' ? 'text-blue-500' : 'text-gray-500'
            }`}
          >
            Requests ({requests.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1 p-4"
        refreshControl={
          <RefreshControl
            refreshing={requestsLoading || friendsLoading}
            onRefresh={handleRefresh}
          />
        }
      >
        {activeTab === 'friends' ? (
          <View>
            {friendsLoading ? (
              <View className="flex-1 items-center justify-center py-8">
                <Text className="text-gray-500">Loading friends...</Text>
              </View>
            ) : friends.length === 0 ? (
              <View className="flex-1 items-center justify-center py-8">
                <Text className="text-gray-500 text-lg mb-2">
                  No friends yet
                </Text>
                <Text className="text-gray-400 text-center">
                  Start connecting with people by sending friend requests!
                </Text>
              </View>
            ) : (
              friends.map(renderFriendCard)
            )}
          </View>
        ) : (
          <View>
            {requestsLoading ? (
              <View className="flex-1 items-center justify-center py-8">
                <Text className="text-gray-500">Loading requests...</Text>
              </View>
            ) : requests.length === 0 ? (
              <View className="flex-1 items-center justify-center py-8">
                <Text className="text-gray-500 text-lg mb-2">
                  No pending requests
                </Text>
                <Text className="text-gray-400 text-center">
                  You'll see friend requests here when people send them to you
                </Text>
              </View>
            ) : (
              requests.map(renderRequestCard)
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
