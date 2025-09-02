import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

interface TypingIndicatorProps {
  isTyping: boolean;
}

export default function TypingIndicator({ isTyping }: TypingIndicatorProps) {
  if (!isTyping) return null;

  return (
    <View className="p-4 flex-row items-center">
      <ActivityIndicator size="small" color="#00d0ff" />
      <Text className="ml-2 text-gray-600">AI is thinking...</Text>
    </View>
  );
}
