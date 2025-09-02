import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import EventCard from './EventCard';
import { Event } from '../../../services/api/types/event';

interface SectionCardProps {
  title: string;
  events: Event[];
  type: 'my' | 'friends' | 'public';
  isLoading: boolean;
}

const SectionCard: React.FC<SectionCardProps> = ({
  title,
  events,
  type,
  isLoading,
}) => {
  return (
    <View className="bg-secondary">
      <Text className="text-xl font-bold text-primary">{title}</Text>
      {isLoading && <ActivityIndicator size="large" className="text-primary" />}
      <View className="">
        {events.map(event => (
          <EventCard key={event.id} event={event} type={type} />
        ))}
      </View>
    </View>
  );
};

export default SectionCard;
