import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { setSessionExpired, logoutAsync } from '../store/slices/auth/authSlice';

const SessionExpiredModal = () => {
  const dispatch = useAppDispatch();
  const sessionExpired = useAppSelector(state => state.auth.sessionExpired);

  const handleOkPress = async () => {
    // Use the comprehensive logout service that clears tokens and Google session
    dispatch(logoutAsync());
    dispatch(setSessionExpired(false));
  };

  return (
    <Modal
      visible={sessionExpired}
      transparent={true}
      animationType="fade"
      onRequestClose={handleOkPress}
    >
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="bg-white rounded-lg p-6 mx-8 max-w-sm w-full">
          <Text className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Session Expired
          </Text>
          <Text className="text-gray-600 mb-6 text-center">
            Your session has expired. Please sign in again to continue.
          </Text>
          <TouchableOpacity
            onPress={handleOkPress}
            className="bg-blue-600 rounded-lg py-3 px-6"
          >
            <Text className="text-white font-semibold text-center">OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default SessionExpiredModal;
