import React from 'react';
import { View } from 'react-native';
import { MainHeader } from '../../components/MainHeader';
import { Tabs } from '../../components/tabs/Tabs';
import MyEvents from './MyEvents';
import PublicEvents from './PublicEvents';
import { useCountEventsQuery } from '../../services/api/hooks';
import FriendsEvents from './FriendsEvents';

export default function EventsScreen() {
  const { data: myEventsCount } = useCountEventsQuery({
    criteria: 'my',
  });
  const { data: publicEventsCount } = useCountEventsQuery({
    criteria: 'public',
  });
  const { data: friendsEventsCount } = useCountEventsQuery({
    criteria: 'friends',
  });
  return (
    <View className="flex-1 bg-secondary">
      <MainHeader title="Events" />

      {/* Tab Navigation */}
      <View className="flex-1 rounded-lg">
        <Tabs
          tabs={[
            {
              title: 'My Events',
              count: myEventsCount?.total,
              content: <MyEvents />,
            },
            {
              title: 'Friends Events',
              count: friendsEventsCount?.total,
              content: <FriendsEvents />,
            },
            {
              title: 'Explore',
              count: publicEventsCount?.total,
              content: <PublicEvents />,
            },
          ]}
        />
      </View>
    </View>
  );
}
