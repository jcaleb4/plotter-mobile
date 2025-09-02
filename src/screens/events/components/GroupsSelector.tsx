import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useGroupsListQuery } from '../../../services/api/hooks';
import { Group } from '../../../services/api/types';

interface GroupsSelectorProps {
  selectedGroupIds: string[];
  onSelectionChange: (groupIds: string[]) => void;
  onClose: () => void;
}

export default function GroupsSelector({
  selectedGroupIds,
  onSelectionChange,
  onClose,
}: GroupsSelectorProps) {
  const [searchText, setSearchText] = useState('');

  const { data: groupsData, isLoading } = useGroupsListQuery(undefined);

  const groups = groupsData?.groups || [];
  const filteredGroups = groups.filter(
    group =>
      group.name.toLowerCase().includes(searchText.toLowerCase()) ||
      (group.description &&
        group.description.toLowerCase().includes(searchText.toLowerCase()))
  );

  const handleToggleGroup = (groupId: string) => {
    const isSelected = selectedGroupIds.includes(groupId);
    if (isSelected) {
      onSelectionChange(selectedGroupIds.filter(id => id !== groupId));
    } else {
      onSelectionChange([...selectedGroupIds, groupId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedGroupIds.length === filteredGroups.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(filteredGroups.map(group => group.id));
    }
  };

  const renderGroupItem = (group: Group) => {
    const isSelected = selectedGroupIds.includes(group.id);

    return (
      <TouchableOpacity
        key={group.id}
        onPress={() => handleToggleGroup(group.id)}
        className={`p-4 border-b border-gray-100 ${
          isSelected ? 'bg-blue-50' : 'bg-white'
        }`}
      >
        <View className="flex-row items-center">
          {/* Group Icon */}
          <View className="w-12 h-12 rounded-full bg-blue-100 mr-3 items-center justify-center">
            <Ionicons name="people" size={24} color="#3b82f6" />
          </View>

          {/* Group Info */}
          <View className="flex-1">
            <Text className="text-lg font-semibold text-gray-800">
              {group.name}
            </Text>
            {group.description && (
              <Text className="text-sm text-gray-500 mt-1" numberOfLines={2}>
                {group.description}
              </Text>
            )}
            <View className="flex-row items-center mt-2">
              <Ionicons name="people-outline" size={14} color="#6b7280" />
              <Text className="text-xs text-gray-500 ml-1">
                {group.openGroup ? 'Open Group' : 'Private Group'}
              </Text>
            </View>
          </View>

          {/* Selection Indicator */}
          <View
            className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
              isSelected
                ? 'bg-blue-500 border-blue-500'
                : 'border-gray-300 bg-white'
            }`}
          >
            {isSelected && (
              <Ionicons name="checkmark" size={16} color="white" />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={onClose} className="p-2">
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold">Select Groups</Text>
        <TouchableOpacity
          onPress={handleSelectAll}
          className="px-3 py-1 rounded-lg bg-blue-100"
        >
          <Text className="text-blue-600 font-medium text-sm">
            {selectedGroupIds.length === filteredGroups.length ? 'None' : 'All'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <View className="flex-row items-center bg-white rounded-lg px-3 py-2 border border-gray-300">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 ml-2 text-gray-900"
            placeholder="Search groups..."
            value={searchText}
            onChangeText={setSearchText}
            autoCapitalize="none"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={20} color="#6b7280" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Selection Summary */}
      {selectedGroupIds.length > 0 && (
        <View className="px-4 py-3 bg-blue-50 border-b border-blue-200">
          <Text className="text-blue-700 font-medium">
            {selectedGroupIds.length} group
            {selectedGroupIds.length === 1 ? '' : 's'} selected
          </Text>
        </View>
      )}

      {/* Groups List */}
      <ScrollView className="flex-1">
        {isLoading ? (
          <View className="flex-1 items-center justify-center py-8">
            <Text className="text-gray-500">Loading groups...</Text>
          </View>
        ) : filteredGroups.length === 0 ? (
          <View className="flex-1 items-center justify-center py-8">
            <Ionicons name="people-outline" size={48} color="#9ca3af" />
            <Text className="text-gray-500 text-lg mb-2 mt-4">
              {searchText ? 'No groups found' : 'No groups yet'}
            </Text>
            <Text className="text-gray-400 text-center px-8">
              {searchText
                ? 'Try adjusting your search terms'
                : 'Create groups to organize events with multiple friends!'}
            </Text>
          </View>
        ) : (
          filteredGroups.map(renderGroupItem)
        )}
      </ScrollView>

      {/* Done Button */}
      <View className="px-4 py-3 bg-white border-t border-gray-200">
        <TouchableOpacity
          onPress={onClose}
          className="bg-blue-500 rounded-lg py-3 px-6"
        >
          <Text className="text-white text-center font-semibold text-lg">
            Done ({selectedGroupIds.length} selected)
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
