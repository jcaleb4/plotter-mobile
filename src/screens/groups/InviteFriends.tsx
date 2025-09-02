import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  useUsersListMutation,
  useFriendsSendRequestMutation,
} from '../../services/api/enhancedEndpoints';
import UserCard from './components/UserCard';
import { User } from '../../services/api/types';

export default function InviteFriends() {
  const [searchEmail, setSearchEmail] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [sendingRequestTo, setSendingRequestTo] = useState<string | null>(null);

  const [searchUsers] = useUsersListMutation();
  const [sendFriendRequest] = useFriendsSendRequestMutation();

  const handleSearch = async () => {
    if (!searchEmail.trim()) {
      Alert.alert('Error', 'Please enter an email to search');
      return;
    }

    setIsSearching(true);
    try {
      const response = await searchUsers({
        body: {
          search: searchEmail,
          limit: '10',
          page: '1',
          sortBy: 'name',
          sortOrder: 'asc',
        },
      }).unwrap();

      setSearchResults(response.data || []);
    } catch {
      Alert.alert('Error', 'Failed to search users. Please try again.');
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSendFriendRequest = async (id: string) => {
    setSendingRequestTo(id);
    try {
      await sendFriendRequest({
        body: {
          addresseeId: id,
        },
      }).unwrap();

      Alert.alert('Success', 'Friend request sent successfully!');
    } catch (error: unknown) {
      const errorMessage =
        (error as { data?: { message?: string } })?.data?.message ||
        'Failed to send friend request';
      Alert.alert('Error', errorMessage);
    } finally {
      setSendingRequestTo(null);
    }
  };

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold text-gray-900 mb-6">
        Invite Friends
      </Text>

      {/* Search Section */}
      <View className="mb-6">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-lg font-semibold text-gray-900">
            Search by Email
          </Text>
          {searchResults.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                setSearchEmail('');
                setSearchResults([]);
              }}
              className="px-3 py-1 bg-gray-200 rounded-lg"
            >
              <Text className="text-gray-600 text-sm">Clear</Text>
            </TouchableOpacity>
          )}
        </View>
        <View className="flex-row">
          <TextInput
            value={searchEmail}
            onChangeText={setSearchEmail}
            placeholder="Enter email address..."
            className="flex-1 bg-white border border-gray-300 rounded-l-lg px-4 py-3 text-gray-900"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity
            onPress={handleSearch}
            disabled={isSearching}
            className={`px-6 py-3 rounded-r-lg ${
              isSearching ? 'bg-gray-400' : 'bg-blue-500'
            }`}
          >
            {isSearching ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Text className="text-white font-medium">Search</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Results Section */}
      {searchResults.length > 0 && (
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Search Results
          </Text>
          <FlatList
            data={searchResults}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <UserCard
                user={item}
                onSendRequest={handleSendFriendRequest}
                isLoading={sendingRequestTo === item.email}
              />
            )}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}

      {searchResults.length === 0 && searchEmail && !isSearching && (
        <View className="items-center justify-center py-8">
          <Text className="text-gray-500 text-center">
            No users found with that email address.
          </Text>
        </View>
      )}
    </View>
  );
}
