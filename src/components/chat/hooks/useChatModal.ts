import { useState, useCallback } from 'react';

export const useChatModal = () => {
  const [inputText, setInputText] = useState('');

  const resetModalState = useCallback(() => {
    setInputText('');
  }, []);

  return {
    inputText,
    setInputText,
    resetModalState,
  };
};
