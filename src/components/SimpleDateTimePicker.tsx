import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SimpleDateTimePickerProps {
  label: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  mode?: 'date' | 'time' | 'datetime';
  minimumDate?: Date;
  maximumDate?: Date;
  required?: boolean;
  placeholder?: string;
}

export default function SimpleDateTimePicker({
  label,
  value,
  onChange,
  mode = 'datetime',
  minimumDate,
  maximumDate,
  required = false,
  placeholder = 'Select date and time',
}: SimpleDateTimePickerProps) {
  const [showModal, setShowModal] = useState(false);
  const [tempDate, setTempDate] = useState('');
  const [tempTime, setTempTime] = useState('');

  const formatDateTime = (date: Date | null) => {
    if (!date) return placeholder;

    switch (mode) {
      case 'date':
        return date.toLocaleDateString('en-US', {
          weekday: 'short',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
      case 'time':
        return date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        });
      case 'datetime':
        return date.toLocaleDateString('en-US', {
          weekday: 'short',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
      default:
        return date.toLocaleDateString();
    }
  };

  const openPicker = () => {
    if (value) {
      const year = value.getFullYear();
      const month = String(value.getMonth() + 1).padStart(2, '0');
      const day = String(value.getDate()).padStart(2, '0');
      const hours = String(value.getHours()).padStart(2, '0');
      const minutes = String(value.getMinutes()).padStart(2, '0');

      setTempDate(`${year}-${month}-${day}`);
      setTempTime(`${hours}:${minutes}`);
    } else {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');

      setTempDate(`${year}-${month}-${day}`);
      setTempTime(`${hours}:${minutes}`);
    }
    setShowModal(true);
  };

  const handleConfirm = () => {
    if (mode === 'date' && tempDate) {
      const dateObj = new Date(`${tempDate}T00:00:00`);
      if (isValidDate(dateObj)) {
        onChange(dateObj);
        setShowModal(false);
      } else {
        Alert.alert(
          'Invalid Date',
          'Please enter a valid date in YYYY-MM-DD format'
        );
      }
    } else if (mode === 'time' && tempTime) {
      const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (timeRegex.test(tempTime)) {
        const [hours, minutes] = tempTime.split(':');
        const dateObj = new Date();
        dateObj.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        onChange(dateObj);
        setShowModal(false);
      } else {
        Alert.alert(
          'Invalid Time',
          'Please enter a valid time in HH:MM format'
        );
      }
    } else if (mode === 'datetime' && tempDate && tempTime) {
      const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!timeRegex.test(tempTime)) {
        Alert.alert(
          'Invalid Time',
          'Please enter a valid time in HH:MM format'
        );
        return;
      }

      const dateObj = new Date(`${tempDate}T${tempTime}:00`);
      if (isValidDate(dateObj)) {
        // Check minimum date constraint
        if (minimumDate && dateObj < minimumDate) {
          Alert.alert(
            'Invalid Date',
            'Selected date must be after the minimum date'
          );
          return;
        }
        // Check maximum date constraint
        if (maximumDate && dateObj > maximumDate) {
          Alert.alert(
            'Invalid Date',
            'Selected date must be before the maximum date'
          );
          return;
        }
        onChange(dateObj);
        setShowModal(false);
      } else {
        Alert.alert('Invalid Date', 'Please enter a valid date and time');
      }
    } else {
      Alert.alert('Missing Information', 'Please fill in all required fields');
    }
  };

  const isValidDate = (date: Date) => {
    return date instanceof Date && !isNaN(date.getTime());
  };

  const getIconName = () => {
    switch (mode) {
      case 'date':
        return 'calendar-outline';
      case 'time':
        return 'time-outline';
      case 'datetime':
        return 'calendar-outline';
      default:
        return 'calendar-outline';
    }
  };

  return (
    <View className="mb-4">
      <Text className="text-sm font-medium text-gray-700 mb-2">
        {label} {required && <Text className="text-red-500">*</Text>}
      </Text>

      <TouchableOpacity
        onPress={openPicker}
        className={`border rounded-lg px-3 py-3 flex-row items-center justify-between ${
          value ? 'border-gray-300' : 'border-gray-300'
        }`}
        activeOpacity={0.7}
      >
        <Text className={`flex-1 ${value ? 'text-gray-900' : 'text-gray-500'}`}>
          {formatDateTime(value)}
        </Text>
        <Ionicons
          name={getIconName()}
          size={20}
          color={value ? '#374151' : '#9ca3af'}
        />
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-lg p-6 w-80 mx-4">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              {label}
            </Text>

            {(mode === 'date' || mode === 'datetime') && (
              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Date
                </Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-3 py-3 text-gray-900"
                  placeholder="YYYY-MM-DD"
                  value={tempDate}
                  onChangeText={setTempDate}
                  maxLength={10}
                />
                <Text className="text-xs text-gray-500 mt-1">
                  Format: YYYY-MM-DD (e.g., 2024-12-25)
                </Text>
              </View>
            )}

            {(mode === 'time' || mode === 'datetime') && (
              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">
                  Time
                </Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-3 py-3 text-gray-900"
                  placeholder="HH:MM"
                  value={tempTime}
                  onChangeText={setTempTime}
                  maxLength={5}
                />
                <Text className="text-xs text-gray-500 mt-1">
                  Format: HH:MM (24-hour, e.g., 14:30)
                </Text>
              </View>
            )}

            <View className="flex-row justify-between mt-6">
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                className="px-6 py-3 border border-gray-300 rounded-lg"
              >
                <Text className="text-gray-700 font-medium">Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleConfirm}
                className="px-6 py-3 bg-primary rounded-lg"
              >
                <Text className="text-white font-medium">Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
