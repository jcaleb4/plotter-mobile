import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Image,
} from 'react-native';
import {
  useGroupsGetWithMembersQuery,
  useGroupsRemoveMemberMutation,
  useGroupsUpdateMemberRoleMutation,
} from '../../services/api/hooks';
import { GroupMember } from '../../services/api/types';
import { useAppSelector } from '../../store/hooks';
import AddFriendsToGroupModal from './components/AddFriendsToGroupModal';

interface GroupDetailsScreenProps {
  route: {
    params: {
      groupId: string;
    };
  };
  navigation: any;
}

export default function GroupDetailsScreen({
  route,
  navigation,
}: GroupDetailsScreenProps) {
  const { groupId } = route.params;
  const [addFriendsModalVisible, setAddFriendsModalVisible] = useState(false);
  const user = useAppSelector(state => state.auth.user);

  // API hooks
  const {
    data: groupData,
    isLoading: groupLoading,
    refetch: refetchGroup,
  } = useGroupsGetWithMembersQuery(
    { groupId },
    { refetchOnMountOrArgChange: true }
  );

  const [removeMember] = useGroupsRemoveMemberMutation();
  const [updateMemberRole] = useGroupsUpdateMemberRoleMutation();

  const handleRefresh = async () => {
    await refetchGroup();
  };

  const handleRemoveMember = (member: GroupMember) => {
    Alert.alert(
      'Remove Member',
      `Are you sure you want to remove ${member.name} from the group?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeMember({
                groupId,
                userId: member.userId,
              }).unwrap();
              Alert.alert('Success', 'Member removed successfully');
            } catch {
              Alert.alert('Error', 'Failed to remove member');
            }
          },
        },
      ]
    );
  };

  const handleChangeRole = (member: GroupMember) => {
    const newRole = member.role === 'admin' ? 'participant' : 'admin';
    const roleText = newRole === 'admin' ? 'Admin' : 'Participant';

    Alert.alert('Change Role', `Change ${member.name}'s role to ${roleText}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Change',
        onPress: async () => {
          try {
            await updateMemberRole({
              groupId,
              userId: member.userId,
              body: { role: newRole },
            }).unwrap();
            Alert.alert('Success', `Role changed to ${roleText}`);
          } catch {
            Alert.alert('Error', 'Failed to change role');
          }
        },
      },
    ]);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'owner':
        return 'text-purple-600 bg-purple-100';
      case 'admin':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getRoleText = (role: string) => {
    switch (role) {
      case 'owner':
        return 'Owner';
      case 'admin':
        return 'Admin';
      default:
        return 'Member';
    }
  };

  const renderMemberCard = (member: GroupMember) => {
    const isCurrentUser = member.userId === user?.id;
    const currentUserMember = groupData?.members.find(
      m => m.userId === user?.id
    );
    const canManage =
      currentUserMember?.role === 'owner' ||
      (currentUserMember?.role === 'admin' && member.role !== 'owner');

    return (
      <View
        key={member.userId}
        className="bg-white rounded-lg p-4 mb-3 shadow-sm"
      >
        <View className="flex-row items-center">
          {member.picture ? (
            <Image
              source={{ uri: member.picture }}
              className="w-12 h-12 rounded-full mr-3"
            />
          ) : (
            <View className="w-12 h-12 rounded-full bg-gray-300 mr-3 items-center justify-center">
              <Text className="text-gray-600 font-semibold text-lg">
                {member.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
          <View className="flex-1">
            <View className="flex-row items-center mb-1">
              <Text className="text-lg font-semibold text-gray-800 mr-2">
                {member.name}
                {isCurrentUser && (
                  <Text className="text-sm text-gray-500"> (You)</Text>
                )}
              </Text>
              <View
                className={`px-2 py-1 rounded-full ${getRoleColor(member.role)}`}
              >
                <Text
                  className={`text-xs font-medium ${getRoleColor(member.role).split(' ')[0]}`}
                >
                  {getRoleText(member.role)}
                </Text>
              </View>
            </View>
            <Text className="text-sm text-gray-500">{member.email}</Text>
            <Text className="text-xs text-gray-400 mt-1">
              Joined {new Date(member.joinedAt).toLocaleDateString()}
            </Text>
          </View>

          {canManage && !isCurrentUser && (
            <View className="flex-row space-x-2">
              {member.role !== 'owner' && (
                <TouchableOpacity
                  onPress={() => handleChangeRole(member)}
                  className="bg-blue-100 px-3 py-2 rounded-lg"
                >
                  <Text className="text-blue-600 text-sm font-medium">
                    {member.role === 'admin' ? 'Demote' : 'Promote'}
                  </Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => handleRemoveMember(member)}
                className="bg-red-100 px-3 py-2 rounded-lg"
              >
                <Text className="text-red-600 text-sm font-medium">Remove</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  if (groupLoading) {
    return (
      <View className="flex-1 bg-gray-50 items-center justify-center">
        <Text className="text-gray-500">Loading group details...</Text>
      </View>
    );
  }

  if (!groupData) {
    return (
      <View className="flex-1 bg-gray-50 items-center justify-center">
        <Text className="text-gray-500">Group not found</Text>
      </View>
    );
  }

  const currentUserMember = groupData.members.find(m => m.userId === user?.id);
  const canAddMembers =
    currentUserMember?.role === 'owner' || currentUserMember?.role === 'admin';

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white border-b border-gray-200 px-4 py-4">
        <View className="flex-row items-center justify-between mb-3">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-blue-500 text-lg">← Back</Text>
          </TouchableOpacity>
          {canAddMembers && (
            <TouchableOpacity
              onPress={() => setAddFriendsModalVisible(true)}
              className="bg-blue-500 px-4 py-2 rounded-lg"
            >
              <Text className="text-white font-medium">Add Friends</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text className="text-2xl font-bold text-gray-800 mb-2">
          {groupData.name}
        </Text>

        {groupData.description && (
          <Text className="text-gray-600 mb-3">{groupData.description}</Text>
        )}

        <View className="flex-row items-center justify-between">
          <Text className="text-sm text-gray-500">
            {groupData.members.length}{' '}
            {groupData.members.length === 1 ? 'member' : 'members'}
          </Text>
          <Text className="text-sm text-gray-500">
            {groupData.openGroup ? 'Open Group' : 'Private Group'}
          </Text>
        </View>
      </View>

      {/* Members List */}
      <ScrollView
        className="flex-1 p-4"
        refreshControl={
          <RefreshControl refreshing={groupLoading} onRefresh={handleRefresh} />
        }
      >
        <Text className="text-lg font-semibold text-gray-800 mb-4">
          Members ({groupData.members.length})
        </Text>

        {groupData.members.map(renderMemberCard)}
      </ScrollView>

      {/* Add Friends Modal */}
      <AddFriendsToGroupModal
        visible={addFriendsModalVisible}
        group={{
          id: groupData.id,
          name: groupData.name,
          description: groupData.description,
          createdBy: groupData.createdBy,
          openGroup: groupData.openGroup,
          createdAt: groupData.createdAt,
          updatedAt: groupData.updatedAt,
          memberCount: groupData.members.length,
          userRole: currentUserMember?.role || 'participant',
        }}
        onClose={() => setAddFriendsModalVisible(false)}
        onSuccess={() => refetchGroup()}
      />
    </View>
  );
}
