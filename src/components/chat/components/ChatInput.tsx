import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ChatInputProps {
  inputText: string;
  setInputText: (text: string) => void;
  onSendMessage: (text: string) => void;
  isTyping: boolean;
}

export default function ChatInput({
  inputText,
  setInputText,
  onSendMessage,
  isTyping,
}: ChatInputProps) {
  const handleSend = () => {
    if (inputText.trim() && !isTyping) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  return (
    <View className="p-4 border-t border-gray-200 flex-row items-center">
      <TextInput
        value={inputText}
        onChangeText={setInputText}
        placeholder="Ask me about places to visit..."
        className="flex-1 border border-gray-300 rounded-full px-4 py-2 mr-2"
        multiline
        maxLength={500}
        style={{ maxHeight: 100 }}
      />
      <TouchableOpacity
        onPress={handleSend}
        disabled={!inputText.trim() || isTyping}
        className={`w-10 h-10 rounded-full items-center justify-center ${
          inputText.trim() && !isTyping ? 'bg-accent' : 'bg-gray-300'
        }`}
      >
        <Ionicons
          name="send"
          size={20}
          color={inputText.trim() && !isTyping ? 'white' : 'gray'}
        />
      </TouchableOpacity>
    </View>
  );
}
