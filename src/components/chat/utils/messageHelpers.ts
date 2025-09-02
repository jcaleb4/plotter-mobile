import { ChatMessage } from '../types/chat';

export const createWelcomeMessage = (): ChatMessage => ({
  id: Date.now().toString(),
  text: "Hi! I'm your AI assistant. I can help you find great places for activities with friends. I'm getting your location to provide better suggestions. What are you looking for?",
  isUser: false,
  timestamp: new Date(),
  type: 'text',
});

export const createQuickActionsMessage = (): ChatMessage => ({
  id: (Date.now() + 1).toString(),
  text: 'Here are some popular options:',
  isUser: false,
  timestamp: new Date(),
  type: 'quick_actions',
  data: [
    'Find restaurants nearby',
    'Coffee shops for working',
    'Things to do with friends',
    'Bars and nightlife',
    'Outdoor activities',
  ],
});

export const createUserMessage = (text: string): ChatMessage => ({
  id: Date.now().toString(),
  text,
  isUser: true,
  timestamp: new Date(),
  type: 'text',
});

export const createErrorMessage = (error?: string): ChatMessage => ({
  id: Date.now().toString(),
  text: error || 'Sorry, I encountered an error. Please try again.',
  isUser: false,
  timestamp: new Date(),
  type: 'text',
});

export const createTextMessage = (text?: string): ChatMessage => ({
  id: Date.now().toString(),
  text: text || 'I understand. How can I help you find a place?',
  isUser: false,
  timestamp: new Date(),
  type: 'text',
});

export const createPlacesMessage = (response: any): ChatMessage => {
  // Debug: Log the places data being received
  console.log('🏪 Places received from API:', {
    totalPlaces: response.data?.length || 0,
    places: response.data,
  });

  const placesCount = response.data?.length || 0;
  const defaultText =
    placesCount > 0
      ? `I found ${placesCount} great places for you!`
      : 'I found some great places for you!';

  return {
    id: Date.now().toString(),
    text: response.response || defaultText,
    isUser: false,
    timestamp: new Date(),
    type: 'places',
    data: response.data,
  };
};

export const createGroupSelectionMessage = (groups: any[]): ChatMessage => ({
  id: Date.now().toString(),
  text: 'Is this for one of your groups, or just for yourself?',
  isUser: false,
  timestamp: new Date(),
  type: 'group_selection',
  data: groups,
});

export const createEventConfirmationMessage = (
  groupName: string,
  groupId: string | null,
  places: any[]
): ChatMessage => ({
  id: Date.now().toString(),
  text: `Perfect! I'll help you find places for ${groupName}. Would you like me to create an event at any of these locations?`,
  isUser: false,
  timestamp: new Date(),
  type: 'event_creation',
  data: { groupId, places },
});

export const createEventSuccessMessage = (placeName: string): ChatMessage => ({
  id: Date.now().toString(),
  text: `Great! I've created an event at ${placeName}. You can find it in your Events tab.`,
  isUser: false,
  timestamp: new Date(),
  type: 'text',
});

export const createLocationSuccessMessage = (): ChatMessage => ({
  id: Date.now().toString(),
  text: '📍 Got your location! Now I can provide personalized place suggestions nearby.',
  isUser: false,
  timestamp: new Date(),
  type: 'text',
});
