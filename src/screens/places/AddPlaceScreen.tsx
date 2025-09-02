import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useCreateLocationMutation } from '../../services/api/hooks';
import { PlacesStackParamList } from '../../navigation/types';

type AddPlaceNavigationProp = NativeStackNavigationProp<
  PlacesStackParamList,
  'AddPlace'
>;

export default function AddPlaceScreen() {
  const navigation = useNavigation<AddPlaceNavigationProp>();
  const [createLocation, { isLoading }] = useCreateLocationMutation();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    address: '',
    image: '',
    latitude: 0,
    longitude: 0,
  });

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter a place name');
      return;
    }

    try {
      await createLocation({
        body: {
          name: formData.name,
          description: formData.description || undefined,
          address: formData.address || undefined,
          image: formData.image || undefined,
          latitude: formData.latitude || undefined,
          longitude: formData.longitude || undefined,
          metadata: {
            isPublic: true,
            isActive: true,
            isVisible: true,
            displayName: true,
            displayDescription: true,
            displayAddress: true,
            displayLocation: true,
          },
        },
      }).unwrap();

      Alert.alert('Success', 'Place added successfully!', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.error('Error creating location:', error);
      Alert.alert('Error', 'Failed to create place. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text className="text-lg font-semibold">Add New Place</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView className="flex-1 px-4 py-6">
          {/* Place Name */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Place Name *
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-3 text-base"
              placeholder="Enter place name"
              value={formData.name}
              onChangeText={value => handleInputChange('name', value)}
              autoCapitalize="words"
            />
          </View>

          {/* Description */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Description
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-3 text-base"
              placeholder="Describe this place"
              value={formData.description}
              onChangeText={value => handleInputChange('description', value)}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          {/* Address */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Address
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-3 text-base"
              placeholder="Enter address"
              value={formData.address}
              onChangeText={value => handleInputChange('address', value)}
              autoCapitalize="words"
            />
          </View>

          {/* Image URL */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Image URL
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-3 text-base"
              placeholder="https://example.com/image.jpg"
              value={formData.image}
              onChangeText={value => handleInputChange('image', value)}
              keyboardType="url"
              autoCapitalize="none"
            />
          </View>

          {/* Coordinates */}
          <View className="mb-6">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Coordinates (Optional)
            </Text>
            <View className="flex-row space-x-3">
              <View className="flex-1">
                <TextInput
                  className="border border-gray-300 rounded-lg px-3 py-3 text-base"
                  placeholder="Latitude"
                  value={formData.latitude.toString()}
                  onChangeText={value =>
                    handleInputChange('latitude', parseFloat(value) || 0)
                  }
                  keyboardType="numeric"
                />
              </View>
              <View className="flex-1">
                <TextInput
                  className="border border-gray-300 rounded-lg px-3 py-3 text-base"
                  placeholder="Longitude"
                  value={formData.longitude.toString()}
                  onChangeText={value =>
                    handleInputChange('longitude', parseFloat(value) || 0)
                  }
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={isLoading || !formData.name.trim()}
            className={`rounded-lg py-4 items-center ${
              isLoading || !formData.name.trim() ? 'bg-gray-300' : 'bg-blue-500'
            }`}
          >
            <Text
              className={`text-base font-semibold ${
                isLoading || !formData.name.trim()
                  ? 'text-gray-500'
                  : 'text-white'
              }`}
            >
              {isLoading ? 'Creating Place...' : 'Add Place'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
