import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Location, Friend, Group } from '../../services/api/types';
import {
  useCreateEventMutation,
  useLocationsListQuery,
  useFriendsListQuery,
  useGroupsListQuery,
} from '../../services/api/hooks';
import { EventsStackParamList } from '../../navigation/types';
import SimpleDateTimePicker from '../../components/SimpleDateTimePicker';
import FriendsSelector from './components/FriendsSelector';
import GroupsSelector from './components/GroupsSelector';

type AddEventNavigationProp = NativeStackNavigationProp<
  EventsStackParamList,
  'AddEvent'
>;

type AddEventRouteProp = RouteProp<EventsStackParamList, 'AddEvent'>;

export default function AddEventScreen() {
  const navigation = useNavigation<AddEventNavigationProp>();
  const route = useRoute<AddEventRouteProp>();
  const [createEvent, { isLoading }] = useCreateEventMutation();

  // Modal states
  const [friendsSelectorVisible, setFriendsSelectorVisible] = useState(false);
  const [groupsSelectorVisible, setGroupsSelectorVisible] = useState(false);

  // Query to get location details for selected locations
  const { data: locationsData } = useLocationsListQuery({
    criteria: 'my',
    page: '1',
    limit: '50',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  // Query to get friends for display
  const { data: friendsData } = useFriendsListQuery({
    page: '1',
    limit: '50',
    sortBy: 'name',
    sortOrder: 'asc',
    status: 'accepted',
  });

  // Query to get groups for display
  const { data: groupsData } = useGroupsListQuery(undefined);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    startDateTime: null as Date | null,
    endDateTime: null as Date | null,
    locations: [] as string[],
    userIds: [] as string[],
    groupIds: [] as string[],
    status: 'confirmed' as 'pending' | 'confirmed' | 'cancelled',
    type: 'public' as 'public' | 'private',
    visibility: 'public' as 'public' | 'private',
  });

  // Handle selected locations from route params
  useEffect(() => {
    if (route.params?.selectedLocationIds) {
      setFormData(prev => ({
        ...prev,
        locations: route.params.selectedLocationIds || [],
      }));
    }
  }, [route.params?.selectedLocationIds]);

  // Get selected location details
  const getSelectedLocationDetails = () => {
    if (!locationsData?.data || !formData.locations.length) return [];

    return locationsData.data.filter((location: Location) =>
      formData.locations.includes(location.id)
    );
  };

  // Get selected friend details
  const getSelectedFriendDetails = () => {
    if (!friendsData?.data || !formData.userIds.length) return [];

    return friendsData.data.filter((friend: Friend) =>
      formData.userIds.includes(friend.id)
    );
  };

  // Get selected group details
  const getSelectedGroupDetails = () => {
    if (!groupsData?.groups || !formData.groupIds.length) return [];

    return groupsData.groups.filter((group: Group) =>
      formData.groupIds.includes(group.id)
    );
  };

  const handleSelectLocations = () => {
    navigation.navigate('LocationSelector', {
      selectedLocationIds: formData.locations,
    });
  };

  const handleRemoveLocation = (locationId: string) => {
    setFormData(prev => ({
      ...prev,
      locations: prev.locations.filter(id => id !== locationId),
    }));
  };

  const handleRemoveFriend = (friendId: string) => {
    setFormData(prev => ({
      ...prev,
      userIds: prev.userIds.filter(id => id !== friendId),
    }));
  };

  const handleRemoveGroup = (groupId: string) => {
    setFormData(prev => ({
      ...prev,
      groupIds: prev.groupIds.filter(id => id !== groupId),
    }));
  };

  const handleFriendsSelectionChange = (friendIds: string[]) => {
    setFormData(prev => ({
      ...prev,
      userIds: friendIds,
    }));
  };

  const handleGroupsSelectionChange = (groupIds: string[]) => {
    setFormData(prev => ({
      ...prev,
      groupIds,
    }));
  };

  const handleInputChange = (
    field: string,
    value: string | string[] | Date | null
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleStartDateTimeChange = (date: Date | null) => {
    setFormData(prev => ({
      ...prev,
      startDateTime: date,
    }));
  };

  const handleEndDateTimeChange = (date: Date | null) => {
    setFormData(prev => ({
      ...prev,
      endDateTime: date,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter an event name');
      return;
    }

    if (!formData.startDateTime) {
      Alert.alert('Error', 'Please select a start date and time');
      return;
    }

    if (!formData.endDateTime) {
      Alert.alert('Error', 'Please select an end date and time');
      return;
    }

    if (formData.startDateTime >= formData.endDateTime) {
      Alert.alert(
        'Error',
        'End date and time must be after start date and time'
      );
      return;
    }

    try {
      await createEvent({
        body: {
          name: formData.name,
          description: formData.description,
          image: formData.image || undefined,
          startDate: formData.startDateTime.toISOString(),
          endDate: formData.endDateTime.toISOString(),
          locationIds: formData.locations,
          userIds: formData.userIds.length > 0 ? formData.userIds : undefined,
          groupIds:
            formData.groupIds.length > 0 ? formData.groupIds : undefined,
          status: formData.status,
          type: formData.type,
          visibility: formData.visibility,
        },
      }).unwrap();

      Alert.alert('Success', 'Event created successfully!', [
        {
          text: 'OK',
          onPress: () => {
            // Navigate back to the events list, clearing the navigation stack
            navigation.reset({
              index: 0,
              routes: [{ name: 'EventsList' }],
            });
          },
        },
      ]);
    } catch {
      Alert.alert('Error', 'Failed to create event. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text className="text-lg font-semibold">Create Event</Text>
          <View className="w-10" />
        </View>

        <ScrollView className="flex-1 px-4 py-6">
          {/* Event Name */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Event Name *
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-3 text-gray-900"
              placeholder="Enter event name"
              value={formData.name}
              onChangeText={value => handleInputChange('name', value)}
              maxLength={100}
            />
          </View>

          {/* Description */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Description
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-3 text-gray-900"
              placeholder="Enter event description"
              value={formData.description}
              onChangeText={value => handleInputChange('description', value)}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              maxLength={500}
            />
          </View>

          {/* Image URL */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Image URL
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-3 text-gray-900"
              placeholder="Enter image URL (optional)"
              value={formData.image}
              onChangeText={value => handleInputChange('image', value)}
              autoCapitalize="none"
              keyboardType="url"
            />
          </View>

          {/* Start Date and Time */}
          <SimpleDateTimePicker
            label="Start Date & Time"
            value={formData.startDateTime}
            onChange={handleStartDateTimeChange}
            mode="datetime"
            required={true}
            placeholder="Select start date and time"
          />

          {/* End Date and Time */}
          <SimpleDateTimePicker
            label="End Date & Time"
            value={formData.endDateTime}
            onChange={handleEndDateTimeChange}
            mode="datetime"
            required={true}
            placeholder="Select end date and time"
            minimumDate={formData.startDateTime || new Date()}
          />

          {/* Location Selection */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Locations
            </Text>

            {/* Selected Locations Display */}
            {formData.locations.length > 0 && (
              <View className="mb-3">
                {getSelectedLocationDetails().map((location: Location) => (
                  <View
                    key={location.id}
                    className="flex-row items-center justify-between bg-gray-50 rounded-lg p-3 mb-2"
                  >
                    <View className="flex-1">
                      <Text className="text-gray-900 font-medium">
                        {location.name || 'Unnamed Location'}
                      </Text>
                      {location.address && (
                        <Text className="text-gray-600 text-sm">
                          📍 {location.address}
                        </Text>
                      )}
                    </View>
                    <TouchableOpacity
                      onPress={() => handleRemoveLocation(location.id)}
                      className="ml-3 p-1"
                    >
                      <Ionicons name="close-circle" size={20} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Select Locations Button */}
            <TouchableOpacity
              onPress={handleSelectLocations}
              className="border-2 border-dashed border-gray-300 rounded-lg py-4 px-4 items-center"
            >
              <Ionicons name="location-outline" size={24} color="#6b7280" />
              <Text className="text-gray-600 mt-2 font-medium">
                {formData.locations.length > 0
                  ? `${formData.locations.length} location${formData.locations.length === 1 ? '' : 's'} selected - Tap to change`
                  : 'Select Locations'}
              </Text>
              <Text className="text-gray-500 text-sm mt-1">
                Choose where your event will take place
              </Text>
            </TouchableOpacity>
          </View>

          {/* Friends Selection */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Invite Friends
            </Text>

            {/* Selected Friends Display */}
            {formData.userIds.length > 0 && (
              <View className="mb-3">
                {getSelectedFriendDetails().map((friend: Friend) => (
                  <View
                    key={friend.id}
                    className="flex-row items-center justify-between bg-gray-50 rounded-lg p-3 mb-2"
                  >
                    <View className="flex-1">
                      <Text className="text-gray-900 font-medium">
                        {friend.name}
                      </Text>
                      <Text className="text-gray-600 text-sm">
                        {friend.email}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleRemoveFriend(friend.id)}
                      className="ml-3 p-1"
                    >
                      <Ionicons name="close-circle" size={20} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Select Friends Button */}
            <TouchableOpacity
              onPress={() => setFriendsSelectorVisible(true)}
              className="border-2 border-dashed border-gray-300 rounded-lg py-4 px-4 items-center"
            >
              <Ionicons name="people-outline" size={24} color="#6b7280" />
              <Text className="text-gray-600 mt-2 font-medium">
                {formData.userIds.length > 0
                  ? `${formData.userIds.length} friend${formData.userIds.length === 1 ? '' : 's'} selected - Tap to change`
                  : 'Select Friends to Invite'}
              </Text>
              <Text className="text-gray-500 text-sm mt-1">
                Choose friends to invite to your event
              </Text>
            </TouchableOpacity>
          </View>

          {/* Groups Selection */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Invite Groups
            </Text>

            {/* Selected Groups Display */}
            {formData.groupIds.length > 0 && (
              <View className="mb-3">
                {getSelectedGroupDetails().map((group: Group) => (
                  <View
                    key={group.id}
                    className="flex-row items-center justify-between bg-gray-50 rounded-lg p-3 mb-2"
                  >
                    <View className="flex-1">
                      <Text className="text-gray-900 font-medium">
                        {group.name}
                      </Text>
                      {group.description && (
                        <Text
                          className="text-gray-600 text-sm"
                          numberOfLines={2}
                        >
                          {group.description}
                        </Text>
                      )}
                    </View>
                    <TouchableOpacity
                      onPress={() => handleRemoveGroup(group.id)}
                      className="ml-3 p-1"
                    >
                      <Ionicons name="close-circle" size={20} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Select Groups Button */}
            <TouchableOpacity
              onPress={() => setGroupsSelectorVisible(true)}
              className="border-2 border-dashed border-gray-300 rounded-lg py-4 px-4 items-center"
            >
              <Ionicons name="people" size={24} color="#6b7280" />
              <Text className="text-gray-600 mt-2 font-medium">
                {formData.groupIds.length > 0
                  ? `${formData.groupIds.length} group${formData.groupIds.length === 1 ? '' : 's'} selected - Tap to change`
                  : 'Select Groups to Invite'}
              </Text>
              <Text className="text-gray-500 text-sm mt-1">
                Choose groups to invite to your event
              </Text>
            </TouchableOpacity>
          </View>

          {/* Event Type */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Event Type
            </Text>
            <View className="flex-row gap-3">
              <TouchableOpacity
                className={`flex-1 border rounded-lg py-3 px-4 ${
                  formData.type === 'public'
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-300'
                }`}
                onPress={() => handleInputChange('type', 'public')}
              >
                <Text
                  className={`text-center font-medium ${
                    formData.type === 'public'
                      ? 'text-primary'
                      : 'text-gray-700'
                  }`}
                >
                  Public
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`flex-1 border rounded-lg py-3 px-4 ${
                  formData.type === 'private'
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-300'
                }`}
                onPress={() => handleInputChange('type', 'private')}
              >
                <Text
                  className={`text-center font-medium ${
                    formData.type === 'private'
                      ? 'text-primary'
                      : 'text-gray-700'
                  }`}
                >
                  Private
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Visibility */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Visibility
            </Text>
            <View className="flex-row gap-3">
              <TouchableOpacity
                className={`flex-1 border rounded-lg py-3 px-4 ${
                  formData.visibility === 'public'
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-300'
                }`}
                onPress={() => handleInputChange('visibility', 'public')}
              >
                <Text
                  className={`text-center font-medium ${
                    formData.visibility === 'public'
                      ? 'text-primary'
                      : 'text-gray-700'
                  }`}
                >
                  Public
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`flex-1 border rounded-lg py-3 px-4 ${
                  formData.visibility === 'private'
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-300'
                }`}
                onPress={() => handleInputChange('visibility', 'private')}
              >
                <Text
                  className={`text-center font-medium ${
                    formData.visibility === 'private'
                      ? 'text-primary'
                      : 'text-gray-700'
                  }`}
                >
                  Private
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Status */}
          <View className="mb-6">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Status
            </Text>
            <View className="flex-row gap-3">
              <TouchableOpacity
                className={`flex-1 border rounded-lg py-3 px-4 ${
                  formData.status === 'pending'
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-gray-300'
                }`}
                onPress={() => handleInputChange('status', 'pending')}
              >
                <Text
                  className={`text-center font-medium ${
                    formData.status === 'pending'
                      ? 'text-yellow-700'
                      : 'text-gray-700'
                  }`}
                >
                  Pending
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`flex-1 border rounded-lg py-3 px-4 ${
                  formData.status === 'confirmed'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-300'
                }`}
                onPress={() => handleInputChange('status', 'confirmed')}
              >
                <Text
                  className={`text-center font-medium ${
                    formData.status === 'confirmed'
                      ? 'text-green-700'
                      : 'text-gray-700'
                  }`}
                >
                  Confirmed
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            className={`rounded-lg py-4 px-6 ${
              isLoading ? 'bg-gray-400' : 'bg-primary'
            }`}
            onPress={handleSubmit}
            disabled={isLoading}
          >
            <Text className="text-white text-center font-semibold text-lg">
              {isLoading ? 'Creating Event...' : 'Create Event'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Friends Selector Modal */}
      <Modal
        visible={friendsSelectorVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <FriendsSelector
          selectedFriendIds={formData.userIds}
          onSelectionChange={handleFriendsSelectionChange}
          onClose={() => setFriendsSelectorVisible(false)}
        />
      </Modal>

      {/* Groups Selector Modal */}
      <Modal
        visible={groupsSelectorVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <GroupsSelector
          selectedGroupIds={formData.groupIds}
          onSelectionChange={handleGroupsSelectionChange}
          onClose={() => setGroupsSelectorVisible(false)}
        />
      </Modal>
    </KeyboardAvoidingView>
  );
}
