import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

interface QuickActionsSectionProps {
  actions: string[];
  onAction: (action: string) => void;
  hasLocation?: boolean;
  isLocationLoading?: boolean;
}

export default function QuickActionsSection({
  actions,
  onAction,
  hasLocation = false,
  isLocationLoading = false,
}: QuickActionsSectionProps) {
  const isLocationDependentAction = (action: string) => {
    return (
      action.toLowerCase().includes('nearby') ||
      action.toLowerCase().includes('find') ||
      action.toLowerCase().includes('coffee') ||
      action.toLowerCase().includes('restaurants') ||
      action.toLowerCase().includes('bars') ||
      action.toLowerCase().includes('outdoor') ||
      action.toLowerCase().includes('things to do')
    );
  };

  return (
    <View className="mt-2">
      {actions.map((action: string, index: number) => {
        const needsLocation = isLocationDependentAction(action);
        const isDisabled = needsLocation && !hasLocation;

        return (
          <TouchableOpacity
            key={index}
            className={`p-2 rounded-lg mt-1 ${
              isDisabled ? 'bg-gray-200' : 'bg-white'
            }`}
            onPress={() => onAction(action)}
            disabled={isDisabled}
          >
            <Text
              className={`text-center ${
                isDisabled ? 'text-gray-500' : 'text-accent'
              }`}
            >
              {action}
              {needsLocation && isLocationLoading && ' (getting location...)'}
              {needsLocation &&
                !hasLocation &&
                !isLocationLoading &&
                ' (location needed)'}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
