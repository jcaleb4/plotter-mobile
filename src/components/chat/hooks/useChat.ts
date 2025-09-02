import { useState, useCallback, useEffect } from 'react';
import { Alert } from 'react-native';
import {
  useChatMutation,
  useGroupsListQuery,
  useCreateEventMutation,
} from '../../../services/api/hooks';
import { useLocation } from '../../../hooks/useLocation';
import { ChatMessage, PlaceResult } from '../types/chat';
import {
  createWelcomeMessage,
  createQuickActionsMessage,
  createUserMessage,
  createErrorMessage,
  createTextMessage,
  createPlacesMessage,
  createGroupSelectionMessage,
  createEventConfirmationMessage,
  createEventSuccessMessage,
  createLocationSuccessMessage,
} from '../utils/messageHelpers';
import { createEventData } from '../utils/eventHelpers';

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [pendingPlaces, setPendingPlaces] = useState<PlaceResult[]>([]);
  const [hasLocationBeenObtained, setHasLocationBeenObtained] = useState(false);

  const {
    location,
    loading: locationLoading,
    requestLocation,
    resetLocation,
  } = useLocation();
  const { data: groupsData } = useGroupsListQuery();
  const [chatMutation] = useChatMutation();
  const [createEvent] = useCreateEventMutation();

  // Monitor location changes and send confirmation when obtained
  useEffect(() => {
    if (location && !hasLocationBeenObtained && messages.length > 0) {
      console.log('📍 Location obtained:', location);
      setHasLocationBeenObtained(true);

      // Add location confirmation message
      setTimeout(() => {
        const locationMessage = createLocationSuccessMessage();
        setMessages(prev => [...prev, locationMessage]);
      }, 500);
    }
  }, [location, hasLocationBeenObtained, messages.length]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim()) return;

      const userMessage = createUserMessage(text);
      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);

      // Debug: Log location data being sent
      const userLocation = location
        ? `${location.latitude},${location.longitude}`
        : undefined;
      console.log('🗺️ Sending message with location:', {
        message: text,
        hasLocation: !!location,
        userLocation,
        locationData: location,
        isLocationLoading: locationLoading,
      });

      // Check if this is a location-dependent request but location is not available
      const isLocationDependentRequest =
        text.toLowerCase().includes('nearby') ||
        text.toLowerCase().includes('find') ||
        text.toLowerCase().includes('coffee') ||
        text.toLowerCase().includes('restaurants') ||
        text.toLowerCase().includes('bars') ||
        text.toLowerCase().includes('outdoor') ||
        text.toLowerCase().includes('things to do');

      if (isLocationDependentRequest && !location && !locationLoading) {
        // Location failed or not available, request it again
        console.log(
          '🔄 Location missing for location-dependent request, requesting again...'
        );
        requestLocation();

        const locationRetryMessage = createErrorMessage(
          'I need your location to find places nearby. Please allow location access and try again.'
        );
        setMessages(prev => [...prev, locationRetryMessage]);
        setIsTyping(false);
        return;
      }

      if (isLocationDependentRequest && locationLoading) {
        // Still loading location
        const locationWaitMessage = createErrorMessage(
          "I'm still getting your location. Please wait a moment and try again."
        );
        setMessages(prev => [...prev, locationWaitMessage]);
        setIsTyping(false);
        return;
      }

      try {
        const response = await chatMutation({
          body: {
            message: text,
            userLocation,
            context: {
              groups:
                groupsData?.groups?.map(g => ({
                  id: g.id,
                  name: g.name,
                  memberCount: g.memberCount,
                })) || [],
              hasLocation: !!location,
            },
          },
        }).unwrap();

        await processAIResponse(response);
      } catch {
        const errorMessage = createErrorMessage();
        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsTyping(false);
      }
    },
    [location, locationLoading, groupsData, chatMutation, requestLocation]
  );

  const processAIResponse = async (response: any) => {
    if (response.success) {
      switch (response.type) {
        case 'places_list':
          const placesMessage = createPlacesMessage(response);
          setMessages(prev => [...prev, placesMessage]);
          setPendingPlaces(response.data);

          if (groupsData?.groups && groupsData.groups.length > 0) {
            setTimeout(() => {
              const groupMessage = createGroupSelectionMessage(
                groupsData.groups
              );
              setMessages(prev => [...prev, groupMessage]);
            }, 1000);
          }
          break;

        default:
          const textMessage = createTextMessage(response.response);
          setMessages(prev => [...prev, textMessage]);
          break;
      }
    } else {
      const errorMessage = createErrorMessage(response.error);
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleQuickAction = useCallback(
    (action: string) => {
      sendMessage(action);
    },
    [sendMessage]
  );

  const handleGroupSelection = useCallback(
    (groupId: string | null) => {
      setSelectedGroupId(groupId);
      const groupName = groupId
        ? groupsData?.groups?.find(g => g.id === groupId)?.name
        : 'yourself';
      const confirmMessage = createEventConfirmationMessage(
        groupName || 'yourself',
        groupId,
        pendingPlaces
      );
      setMessages(prev => [...prev, confirmMessage]);
    },
    [groupsData, pendingPlaces]
  );

  const createEventForPlace = useCallback(
    async (place: PlaceResult) => {
      try {
        const eventData = createEventData(place, selectedGroupId || undefined);
        await createEvent({ body: eventData }).unwrap();

        const successMessage = createEventSuccessMessage(place.name);
        setMessages(prev => [...prev, successMessage]);
      } catch {
        Alert.alert('Error', 'Failed to create event. Please try again.');
      }
    },
    [selectedGroupId, createEvent]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setSelectedGroupId(null);
    setPendingPlaces([]);
    setHasLocationBeenObtained(false);
    resetLocation();
  }, [resetLocation]);

  const initializeChat = useCallback(() => {
    // Request location when chat initializes
    console.log('🚀 ChatModal opened, requesting location...');
    requestLocation();

    const welcomeMessage = createWelcomeMessage();
    setMessages([welcomeMessage]);

    setTimeout(() => {
      const quickActionsMessage = createQuickActionsMessage();
      setMessages(prev => [...prev, quickActionsMessage]);
    }, 1000);
  }, [requestLocation]);

  return {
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
  };
};
