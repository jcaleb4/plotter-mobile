import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Group } from '../../../services/api/types';

interface GroupCardProps {
  group: Group;
  onPress?: (group: Group) => void;
  onEdit?: (group: Group) => void;
  onDelete?: (group: Group) => void;
}

export default function GroupCard({
  group,
  onPress,
  onEdit,
  onDelete,
}: GroupCardProps) {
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

  return (
    <TouchableOpacity
      onPress={() => onPress?.(group)}
      className="bg-white rounded-lg p-4 mb-3 shadow-sm border border-gray-100"
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 mr-3">
          <View className="flex-row items-center mb-2">
            <Text className="text-lg font-semibold text-gray-800 flex-1">
              {group.name}
            </Text>
            <View
              className={`px-2 py-1 rounded-full ${getRoleColor(group.userRole)}`}
            >
              <Text
                className={`text-xs font-medium ${getRoleColor(group.userRole).split(' ')[0]}`}
              >
                {getRoleText(group.userRole)}
              </Text>
            </View>
          </View>

          {group.description && (
            <Text className="text-sm text-gray-600 mb-2" numberOfLines={2}>
              {group.description}
            </Text>
          )}

          <View className="flex-row items-center justify-between">
            <Text className="text-xs text-gray-500">
              {group.memberCount}{' '}
              {group.memberCount === 1 ? 'member' : 'members'}
            </Text>
            <Text className="text-xs text-gray-400">
              {group.openGroup ? 'Open Group' : 'Private Group'}
            </Text>
          </View>

          {group.createdAt && (
            <Text className="text-xs text-gray-400 mt-1">
              Created {new Date(group.createdAt).toLocaleDateString()}
            </Text>
          )}
        </View>

        {(group.userRole === 'owner' || group.userRole === 'admin') && (
          <View className="flex-row space-x-2">
            {onEdit && (
              <TouchableOpacity
                onPress={() => onEdit(group)}
                className="bg-blue-100 px-3 py-2 rounded-lg"
              >
                <Text className="text-blue-600 text-sm font-medium">Edit</Text>
              </TouchableOpacity>
            )}
            {group.userRole === 'owner' && onDelete && (
              <TouchableOpacity
                onPress={() => onDelete(group)}
                className="bg-red-100 px-3 py-2 rounded-lg"
              >
                <Text className="text-red-600 text-sm font-medium">Delete</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
