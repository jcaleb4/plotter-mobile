import React, { useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocation } from '../hooks/useLocation';

interface LocationModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function LocationModal({
  visible,
  onClose,
}: LocationModalProps) {
  const { location, loading, error, requestLocation, resetLocation } =
    useLocation();

  useEffect(() => {
    if (visible) {
      console.log('Modal opened, requesting location...');
      requestLocation();
    } else {
      console.log('Modal closed, resetting location...');
      resetLocation();
    }
  }, [visible, requestLocation, resetLocation]);

  // Debug the current state
  useEffect(() => {
    console.log('LocationModal state:', { location, loading, error, visible });
  }, [location, loading, error, visible]);

  const handleRetry = () => {
    requestLocation();
  };

  const copyToClipboard = async () => {
    if (location) {
      // Note: You might want to install expo-clipboard for clipboard functionality
      // For now, we'll just show an alert
      Alert.alert(
        'Location Copied',
        `Latitude: ${location.latitude}, Longitude: ${location.longitude}`,
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="bg-white rounded-2xl p-6 m-4 w-11/12 max-w-sm">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-gray-800">
              Your Location 123
            </Text>
            <TouchableOpacity onPress={onClose} className="p-2 -m-2">
              <Ionicons name="close" size={24} color="#374151" />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View className="items-center py-4">
            {loading && (
              <View className="items-center">
                <ActivityIndicator size="large" color="#00d0ff" />
                <Text className="text-gray-600 mt-2">
                  Getting your location...
                </Text>
              </View>
            )}

            {error && (
              <View className="items-center">
                <Ionicons name="location-outline" size={48} color="#ef4444" />
                <Text className="text-red-500 text-center mt-2">{error}</Text>
                <TouchableOpacity
                  onPress={handleRetry}
                  className="bg-blue-500 px-4 py-2 rounded-lg mt-4"
                >
                  <Text className="text-white font-medium">Try Again</Text>
                </TouchableOpacity>
              </View>
            )}

            {(() => {
              console.log('Rendering conditions check:', {
                hasLocation: !!location,
                isLoading: loading,
                hasError: !!error,
                shouldShow: location && !loading && !error,
              });
              return null;
            })()}

            {location && !loading && !error && (
              <View className="items-center w-full">
                <Ionicons
                  name="location"
                  size={48}
                  color="#10b981"
                  className="mb-4"
                />

                <View className="bg-gray-50 rounded-lg p-4 w-full">
                  <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-gray-600 font-medium">Latitude:</Text>
                    <Text className="text-gray-800 font-mono">
                      {location.latitude.toFixed(6)}
                    </Text>
                  </View>

                  <View className="flex-row items-center justify-between">
                    <Text className="text-gray-600 font-medium">
                      Longitude:
                    </Text>
                    <Text className="text-gray-800 font-mono">
                      {location.longitude.toFixed(6)}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={copyToClipboard}
                  className="bg-accent px-6 py-3 rounded-lg mt-4 flex-row items-center"
                >
                  <Ionicons name="copy-outline" size={16} color="white" />
                  <Text className="text-white font-medium ml-2">
                    Copy Coordinates
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Footer */}
          <TouchableOpacity
            onPress={onClose}
            className="bg-gray-200 px-6 py-3 rounded-lg mt-4"
          >
            <Text className="text-gray-700 font-medium text-center">Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
