import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

interface Group {
  id: string;
  name: string;
  memberCount: number;
}

interface GroupSelectionSectionProps {
  groups: Group[];
  onSelection: (groupId: string | null) => void;
}

export default function GroupSelectionSection({
  groups,
  onSelection,
}: GroupSelectionSectionProps) {
  return (
    <View className="mt-2">
      <TouchableOpacity
        className="bg-white p-2 rounded-lg mt-1"
        onPress={() => onSelection(null)}
      >
        <Text className="text-accent text-center">Just for me</Text>
      </TouchableOpacity>

      {groups.map((group: Group) => (
        <TouchableOpacity
          key={group.id}
          className="bg-white p-2 rounded-lg mt-1"
          onPress={() => onSelection(group.id)}
        >
          <Text className="text-accent text-center">
            {group.name} ({group.memberCount} members)
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
