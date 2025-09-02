import React from 'react';
import { FlatList } from 'react-native';
import ChatMessage from './ChatMessage';
import { ChatMessage as ChatMessageType } from '../types/chat';

interface MessagesListProps {
  messages: ChatMessageType[];
  flatListRef: React.RefObject<FlatList>;
  onQuickAction: (action: string) => void;
  onGroupSelection: (groupId: string | null) => void;
  onCreateEvent: (place: any) => void;
  hasLocation?: boolean;
  isLocationLoading?: boolean;
}

export default function MessagesList({
  messages,
  flatListRef,
  onQuickAction,
  onGroupSelection,
  onCreateEvent,
  hasLocation = false,
  isLocationLoading = false,
}: MessagesListProps) {
  const renderMessage = ({ item }: { item: ChatMessageType }) => (
    <ChatMessage
      message={item}
      onQuickAction={onQuickAction}
      onGroupSelection={onGroupSelection}
      onCreateEvent={onCreateEvent}
      hasLocation={hasLocation}
      isLocationLoading={isLocationLoading}
    />
  );

  return (
    <FlatList
      ref={flatListRef}
      data={messages}
      renderItem={renderMessage}
      keyExtractor={item => item.id}
      className="flex-1 p-4"
      onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      showsVerticalScrollIndicator={false}
    />
  );
}
