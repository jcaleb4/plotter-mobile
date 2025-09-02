import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Image from '../../../components/image/Image';
import { Event } from '../../../services/api/types/event';
import { parseTimestampDetailed } from '../../../utils/time';
import { EventsStackParamList } from '../../../navigation/types';
// import { useLocationsListQuery } from '../../../services/api/hooks';

interface EventCardProps {
  event: Event;
  type: 'my' | 'friends' | 'public';
}

type EventCardNavigationProp = NativeStackNavigationProp<EventsStackParamList>;

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const navigation = useNavigation<EventCardNavigationProp>();

  const { formattedDate, formattedTime } = parseTimestampDetailed(
    event.startDate
  );

  const { formattedDate: formattedEndDate, formattedTime: formattedEndTime } =
    parseTimestampDetailed(event.endDate);

  const handlePress = () => {
    navigation.navigate('EventDetails', { eventId: event.id });
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="bg-white rounded-lg pb-4 mb-3 shadow-sm overflow-hidden"
      activeOpacity={0.7}
    >
      <View className="flex-row items-center justify-center h-20 relative">
        {event.locations?.map(location => {
          return <Image source={location.image || ''} key={location.id} />;
        })}
        <Text className="text-lg font-semibold text-white mb-2 px-4 absolute -bottom-2 leading-loose left-0 bg-black/50 w-full">
          {event.name}
        </Text>
      </View>

      <Text className="text-gray-600 mb-1">
        📅 {formattedDate} {formattedTime} at {formattedEndDate}{' '}
        {formattedEndTime}
      </Text>
      {/* <Text className="text-gray-600 mb-1">📍 {event.locations.map(location => location.name).join(', ')}</Text> */}
      {/* {type === 'friends' && (
        <Text className="text-blue-600 text-sm">👤 {event.friend}'s event</Text>
      )} */}
      {/* {type === 'public' && (
        <Text className="text-green-600 text-sm">
          👥 {event.attendees} attendees
        </Text>
      )} */}
    </TouchableOpacity>
  );
};

export default EventCard;
