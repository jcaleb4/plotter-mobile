import React from 'react';
import { View } from 'react-native';
import SectionCard from './components/SectionCard';
import { useEventsListQuery } from '../../services/api/hooks';

export default function FriendsEvents() {
  const { data: friendsEvents, isLoading: friendsEventsLoading } =
    useEventsListQuery({
      criteria: 'friends',
      page: '1',
      limit: '10',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });

  return (
    <View>
      <View className="px-4 pb-10">
        <SectionCard
          title="Friends Events"
          events={friendsEvents?.data || []}
          type="friends"
          isLoading={friendsEventsLoading}
        />
      </View>
    </View>
  );
}
