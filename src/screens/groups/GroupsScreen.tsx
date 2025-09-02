import React from 'react';
import { View } from 'react-native';
import { MainHeader } from '../../components/MainHeader';
import { Tabs } from '../../components/tabs/Tabs';
import {
  useFriendsCountQuery,
  useGroupsCountQuery,
} from '../../services/api/hooks';
import Friends from './Friends';
import MyGroups from './MyGroups';
import InviteFriends from './InviteFriends';

interface GroupsScreenProps {
  navigation?: {
    navigate: (screen: string, params?: Record<string, unknown>) => void;
  };
}

export default function GroupsScreen({ navigation }: GroupsScreenProps) {
  const { data: countMyGroupsData } = useGroupsCountQuery();
  const { data: countFriendsData } = useFriendsCountQuery({
    status: 'accepted',
  });

  return (
    <View className="flex-1 bg-secondary">
      <MainHeader title="Groups" />

      <View className="flex-1">
        <Tabs
          tabs={[
            {
              title: 'Groups',
              count: countMyGroupsData?.count || 0,
              content: <MyGroups navigation={navigation} />,
            },
            {
              title: 'Friends',
              count: countFriendsData?.count || 0,
              content: <Friends />,
            },
            {
              title: 'Search',
              // count: 0,
              content: <InviteFriends />,
            },
          ]}
        />
      </View>
    </View>
  );
}
