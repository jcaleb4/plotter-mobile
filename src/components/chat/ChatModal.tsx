import React, { useEffect, useRef } from 'react';
import { Modal, KeyboardAvoidingView, Platform, FlatList } from 'react-native';

import ChatHeader from './components/ChatHeader';
import LocationStatus from './components/LocationStatus';
import MessagesList from './components/MessagesList';
import TypingIndicator from './components/TypingIndicator';
import ChatInput from './components/ChatInput';
import { useChat } from './hooks/useChat';
import { useChatModal } from './hooks/useChatModal';

interface ChatModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function ChatModal({ visible, onClose }: ChatModalProps) {
  const {
    messages,
    isTyping,
    location,
    locationLoading,
    sendMessage,
    clearMessages,
    handleQuickAction,
    handleGroupSelection,
    createEventForPlace,
    initializeChat,
  } = useChat();

  const { inputText, setInputText, resetModalState } = useChatModal();

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (visible) {
      initializeChat();
    } else {
      resetModalState();
      clearMessages();
    }
  }, [visible, initializeChat, resetModalState, clearMessages]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        className="flex-1 bg-white"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ChatHeader onClose={onClose} />

        <LocationStatus loading={locationLoading} />

        <MessagesList
          messages={messages}
          flatListRef={flatListRef}
          onQuickAction={handleQuickAction}
          onGroupSelection={handleGroupSelection}
          onCreateEvent={createEventForPlace}
          hasLocation={!!location}
          isLocationLoading={locationLoading}
        />

        <TypingIndicator isTyping={isTyping} />

        <ChatInput
          inputText={inputText}
          setInputText={setInputText}
          onSendMessage={sendMessage}
          isTyping={isTyping}
        />
      </KeyboardAvoidingView>
    </Modal>
  );
}
