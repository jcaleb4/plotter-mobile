import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import {
  useGroupsListQuery,
  useGroupsDeleteMutation,
} from '../../services/api/hooks';
import { Group } from '../../services/api/types';
import GroupCard from './components/GroupCard';
import CreateGroupModal from './components/CreateGroupModal';
import AddFriendsToGroupModal from './components/AddFriendsToGroupModal';

interface MyGroupsProps {
  navigation?: {
    navigate: (screen: string, params?: Record<string, unknown>) => void;
  };
}

export default function MyGroups({ navigation }: MyGroupsProps) {
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [addFriendsModalVisible, setAddFriendsModalVisible] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  // API hooks
  const {
    data: groupsData,
    isLoading: groupsLoading,
    refetch: refetchGroups,
  } = useGroupsListQuery(undefined, { refetchOnMountOrArgChange: true });

  const [deleteGroup] = useGroupsDeleteMutation();

  const handleRefresh = async () => {
    await refetchGroups();
  };

  const handleGroupPress = (group: Group) => {
    if (navigation) {
      navigation.navigate('GroupDetails', { groupId: group.id });
    }
  };

  const handleEditGroup = (_group: Group) => {
    // TODO: Open edit group modal
    Alert.alert(
      'Coming Soon',
      'Edit group functionality will be available soon!'
    );
  };

  const handleDeleteGroup = (group: Group) => {
    Alert.alert(
      'Delete Group',
      `Are you sure you want to delete "${group.name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteGroup({ groupId: group.id }).unwrap();
              Alert.alert('Success', 'Group deleted successfully');
            } catch {
              Alert.alert('Error', 'Failed to delete group');
            }
          },
        },
      ]
    );
  };

  const handleAddFriends = (group: Group) => {
    setSelectedGroup(group);
    setAddFriendsModalVisible(true);
  };

  const groups = groupsData?.groups || [];

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header with Create Button */}
      <View className="bg-white border-b border-gray-200 px-4 py-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-semibold text-gray-800">
            My Groups ({groups.length})
          </Text>
          <TouchableOpacity
            onPress={() => setCreateModalVisible(true)}
            className="bg-blue-500 px-4 py-2 rounded-lg"
          >
            <Text className="text-white font-medium">Create Group</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Groups List */}
      <ScrollView
        className="flex-1 p-4"
        refreshControl={
          <RefreshControl
            refreshing={groupsLoading}
            onRefresh={handleRefresh}
          />
        }
      >
        {groupsLoading ? (
          <View className="flex-1 items-center justify-center py-8">
            <Text className="text-gray-500">Loading groups...</Text>
          </View>
        ) : groups.length === 0 ? (
          <View className="flex-1 items-center justify-center py-8">
            <Text className="text-gray-500 text-lg mb-2">No groups yet</Text>
            <Text className="text-gray-400 text-center mb-4">
              Create your first group to start organizing events with friends!
            </Text>
            <TouchableOpacity
              onPress={() => setCreateModalVisible(true)}
              className="bg-blue-500 px-6 py-3 rounded-lg"
            >
              <Text className="text-white font-medium">
                Create Your First Group
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            {groups.map(group => (
              <View key={group.id}>
                <GroupCard
                  group={group}
                  onPress={handleGroupPress}
                  onEdit={handleEditGroup}
                  onDelete={handleDeleteGroup}
                />

                {/* Add Friends Button for each group */}
                <TouchableOpacity
                  onPress={() => handleAddFriends(group)}
                  className="bg-green-100 mx-4 mb-3 px-4 py-2 rounded-lg border border-green-200"
                >
                  <Text className="text-green-600 font-medium text-center">
                    Add Friends to {group.name}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Create Group Modal */}
      <CreateGroupModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onSuccess={() => refetchGroups()}
      />

      {/* Add Friends Modal */}
      <AddFriendsToGroupModal
        visible={addFriendsModalVisible}
        group={selectedGroup}
        onClose={() => {
          setAddFriendsModalVisible(false);
          setSelectedGroup(null);
        }}
        onSuccess={() => refetchGroups()}
      />
    </View>
  );
}
