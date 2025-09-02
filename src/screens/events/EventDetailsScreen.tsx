import React from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  useGetEventByIdQuery,
  useDeleteEventMutation,
} from '../../services/api/hooks';
import { EventsStackParamList } from '../../navigation/types';

type EventDetailsRouteProp = RouteProp<EventsStackParamList, 'EventDetails'>;
type EventDetailsNavigationProp = NativeStackNavigationProp<
  EventsStackParamList,
  'EventDetails'
>;

export default function EventDetailsScreen() {
  const route = useRoute<EventDetailsRouteProp>();
  const navigation = useNavigation<EventDetailsNavigationProp>();
  const { eventId } = route.params;

  const { data: event, isLoading } = useGetEventByIdQuery({ id: eventId });
  const [deleteEvent, { isLoading: isDeleting }] = useDeleteEventMutation();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleEdit = () => {
    // Navigate to edit screen when it's available
    Alert.alert('Edit Event', 'Edit functionality coming soon!');
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Event',
      'Are you sure you want to delete this event? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteEvent({ id: eventId }).unwrap();
              Alert.alert('Success', 'Event deleted successfully!', [
                {
                  text: 'OK',
                  onPress: () => navigation.goBack(),
                },
              ]);
            } catch (error) {
              console.error('Error deleting event:', error);
              Alert.alert('Error', 'Failed to delete event. Please try again.');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600';
      case 'pending':
        return 'text-yellow-600';
      case 'cancelled':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'checkmark-circle';
      case 'pending':
        return 'time';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'help-circle';
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500">Loading event details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!event) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500">Event not found</Text>
          <TouchableOpacity
            onPress={handleBack}
            className="mt-4 bg-primary px-4 py-2 rounded-lg"
          >
            <Text className="text-white">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Header Image */}
        {event.image ? (
          <ImageBackground source={{ uri: event.image }} className="h-80">
            <View className="flex-1 bg-black/30">
              <View className="flex-row justify-between items-center p-4 pt-12">
                <TouchableOpacity
                  onPress={handleBack}
                  className="bg-white/90 rounded-full p-2"
                >
                  <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <View className="flex-row gap-3">
                  <TouchableOpacity
                    onPress={handleEdit}
                    className="bg-white/90 rounded-full p-2"
                  >
                    <Ionicons name="pencil" size={20} color="#000" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleDelete}
                    className="bg-white/90 rounded-full p-2"
                    disabled={isDeleting}
                  >
                    <Ionicons name="trash" size={20} color="#dc2626" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ImageBackground>
        ) : (
          <View className="bg-gray-200 h-80">
            <View className="flex-row justify-between items-center p-4 pt-12">
              <TouchableOpacity
                onPress={handleBack}
                className="bg-white rounded-full p-2"
              >
                <Ionicons name="arrow-back" size={24} color="#000" />
              </TouchableOpacity>
              <View className="flex-row gap-3">
                <TouchableOpacity
                  onPress={handleEdit}
                  className="bg-white rounded-full p-2"
                >
                  <Ionicons name="pencil" size={20} color="#000" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleDelete}
                  className="bg-white rounded-full p-2"
                  disabled={isDeleting}
                >
                  <Ionicons name="trash" size={20} color="#dc2626" />
                </TouchableOpacity>
              </View>
            </View>
            <View className="flex-1 justify-center items-center">
              <Ionicons name="calendar" size={80} color="#9ca3af" />
            </View>
          </View>
        )}

        {/* Event Details */}
        <View className="p-6">
          {/* Event Name */}
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            {event.name}
          </Text>

          {/* Status */}
          <View className="flex-row items-center mb-4">
            <Ionicons
              name={getStatusIcon(event.status)}
              size={20}
              color={
                event.status === 'confirmed'
                  ? '#16a34a'
                  : event.status === 'pending'
                    ? '#ca8a04'
                    : '#dc2626'
              }
            />
            <Text
              className={`ml-2 font-medium capitalize ${getStatusColor(event.status)}`}
            >
              {event.status}
            </Text>
          </View>

          {/* Date and Time */}
          <View className="bg-gray-50 rounded-lg p-4 mb-6">
            <View className="flex-row items-center mb-3">
              <Ionicons name="calendar-outline" size={20} color="#6b7280" />
              <Text className="ml-3 text-gray-700 font-medium">
                {formatDate(event.startDate)}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="time-outline" size={20} color="#6b7280" />
              <Text className="ml-3 text-gray-700">
                {formatTime(event.startDate)} - {formatTime(event.endDate)}
              </Text>
            </View>
          </View>

          {/* Event Type and Visibility */}
          <View className="flex-row gap-3 mb-6">
            <View className="bg-blue-50 px-3 py-1 rounded-full">
              <Text className="text-blue-700 font-medium capitalize">
                {event.type}
              </Text>
            </View>
            <View className="bg-purple-50 px-3 py-1 rounded-full">
              <Text className="text-purple-700 font-medium capitalize">
                {event.visibility}
              </Text>
            </View>
          </View>

          {/* Description */}
          {event.description && (
            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Description
              </Text>
              <Text className="text-gray-700 leading-6">
                {event.description}
              </Text>
            </View>
          )}

          {/* Locations */}
          {event.locations && event.locations.length > 0 && (
            <View className="mb-6">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Locations
              </Text>
              {event.locations.map(location => (
                <View key={location.id} className="flex-row items-center mb-2">
                  <Ionicons name="location-outline" size={16} color="#6b7280" />
                  <Text className="ml-2 text-gray-700">
                    {location.name || location.address || 'Unnamed Location'}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Event Info */}
          <View className="border-t border-gray-200 pt-6">
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Event Information
            </Text>
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Created</Text>
                <Text className="text-gray-900">
                  {event.createdAt ? formatDate(event.createdAt) : 'N/A'}
                </Text>
              </View>
              {event.updatedAt && (
                <View className="flex-row justify-between">
                  <Text className="text-gray-600">Last Updated</Text>
                  <Text className="text-gray-900">
                    {new Date(event.updatedAt).toLocaleDateString()}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
