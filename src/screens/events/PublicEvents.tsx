import React from 'react';
import { View } from 'react-native';
import SectionCard from './components/SectionCard';
import { useEventsListQuery } from '../../services/api/hooks';

export default function MyEvents() {
  const { data: myEvents, isLoading: myEventsLoading } = useEventsListQuery({
    criteria: 'public',
    page: '1',
    limit: '10',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  return (
    <View>
      <View className="px-4 pb-10">
        <SectionCard
          title="Public Events"
          events={myEvents?.data || []}
          type="public"
          isLoading={myEventsLoading}
        />
      </View>
    </View>
  );
}
