import React from 'react';
import { View, Text } from 'react-native';
import { ChatMessage as ChatMessageType } from '../types/chat';
import QuickActionsSection from './QuickActionsSection';
import PlacesSection from './PlacesSection';
import GroupSelectionSection from './GroupSelectionSection';

interface ChatMessageProps {
  message: ChatMessageType;
  onQuickAction: (action: string) => void;
  onGroupSelection: (groupId: string | null) => void;
  onCreateEvent: (place: any) => void;
  hasLocation?: boolean;
  isLocationLoading?: boolean;
}

export default function ChatMessage({
  message,
  onQuickAction,
  onGroupSelection,
  onCreateEvent,
  hasLocation = false,
  isLocationLoading = false,
}: ChatMessageProps) {
  return (
    <View className={`mb-4 ${message.isUser ? 'items-end' : 'items-start'}`}>
      <View
        className={`max-w-[80%] p-3 rounded-2xl ${
          message.isUser ? 'bg-accent' : 'bg-gray-100'
        }`}
      >
        <Text className={`${message.isUser ? 'text-white' : 'text-gray-800'}`}>
          {message.text}
        </Text>

        {message.type === 'quick_actions' && message.data && (
          <QuickActionsSection
            actions={message.data}
            onAction={onQuickAction}
            hasLocation={hasLocation}
            isLocationLoading={isLocationLoading}
          />
        )}

        {message.type === 'places' && message.data && (
          <PlacesSection places={message.data} onCreateEvent={onCreateEvent} />
        )}

        {message.type === 'group_selection' && message.data && (
          <GroupSelectionSection
            groups={message.data}
            onSelection={onGroupSelection}
          />
        )}
      </View>

      <Text className="text-xs text-gray-500 mt-1">
        {message.timestamp.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </Text>
    </View>
  );
}
