import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import SectionCard from './components/SectionCard';
import { useEventsListQuery } from '../../services/api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { EventsStackParamList } from '../../navigation/types';

type EventsNavigationProp = NativeStackNavigationProp<EventsStackParamList>;

export default function MyEvents() {
  const navigation = useNavigation<EventsNavigationProp>();
  const { data: myEvents, isLoading: myEventsLoading } = useEventsListQuery({
    criteria: 'my',
    page: '1',
    limit: '10',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const handleAddEvent = () => {
    navigation.navigate('AddEvent', {});
  };

  return (
    <View className="">
      <View className="flex-row justify-end pb-4">
        <TouchableOpacity
          onPress={handleAddEvent}
          className="bg-primary rounded-full justify-center items-center flex-row gap-2 pl-3 pr-4 py-2"
        >
          <Ionicons name="add" size={16} color="white" />
          <Text className="text-white text-sm">Add Event</Text>
        </TouchableOpacity>
      </View>
      <View className="px-4 pb-10">
        <SectionCard
          title="My Events"
          events={myEvents?.data || []}
          type="my"
          isLoading={myEventsLoading}
        />
      </View>
    </View>
  );
}
