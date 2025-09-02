import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useAppDispatch } from '../store/hooks';
import {
  setCredentials,
  setLoading,
  setError,
} from '../store/slices/auth/authSlice';
import { exchangeIdTokenForJWT } from '../services/jwtService';
import { storeGoogleIdToken } from '../services/tokenStorage';
import {
  GoogleSignin,
  statusCodes,
  isSuccessResponse,
  isErrorWithCode,
} from '@react-native-google-signin/google-signin';

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState<string>(''); // Add debug info state

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      setDebugInfo('Starting Google login...');

      await GoogleSignin.hasPlayServices();

      GoogleSignin.configure({
        webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID, // Web client ID - required for offline access
        iosClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID_IOS, // iOS client ID
        offlineAccess: true, // Enable offline access with proper web client ID
        scopes: ['profile', 'email'], // specify the scopes you need
        forceCodeForRefreshToken: true, // Forces account selection dialog
      });

      const response = await GoogleSignin.signIn();

      if (isSuccessResponse(response)) {
        const { idToken } = response.data;

        if (!idToken) {
          throw new Error('No ID token received from Google');
        }

        setDebugInfo('Exchanging Google token for JWT...');

        // Store the Google ID token
        await storeGoogleIdToken(idToken);

        // Exchange Google ID token for JWT
        const jwtResponse = await exchangeIdTokenForJWT(idToken);

        console.log(
          'jwtResponse ===========================^^^^^^^^^^^^>>>>>',
          jwtResponse.user.picture
        );

        dispatch(
          setCredentials({
            token: jwtResponse.jwt,
            user: {
              id: jwtResponse.user.id,
              email: jwtResponse.user.email,
              name: jwtResponse.user.name,
              picture: jwtResponse.user.picture,
              provider: 'google',
            },
          })
        );

        setDebugInfo('Login successful!');
      } else {
        setDebugInfo('Google login was cancelled or failed');
        dispatch(setError('Google login was cancelled or failed'));
      }

      // Worked
      dispatch(setLoading(false));
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error('Google login error:', error);
      if (isErrorWithCode(error)) {
        const errorMessage = error.message;
        const errorCode = error.code;

        switch (errorCode) {
          case statusCodes.SIGN_IN_CANCELLED:
            setDebugInfo('Google login was cancelled');
            dispatch(setError('Google login was cancelled'));
            break;
          case statusCodes.IN_PROGRESS:
            setDebugInfo('Google login is in progress');
            dispatch(setError('Google login is in progress'));
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            setDebugInfo('Google login is not available');
            dispatch(setError('Google login is not available'));
            break;
          default:
            setDebugInfo(`errorCode: ${errorCode}`);
            dispatch(setError(`errorCode: ${errorCode}`));
            break;
        }
        dispatch(setError(errorMessage));
      } else {
        const errorMessage =
          error instanceof Error ? error.message : 'Google login failed';
        setDebugInfo(errorMessage);
        dispatch(setError(errorMessage));
      }
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center px-8">
        <View className="items-center mb-12">
          <Text className="text-4xl font-bold text-blue-800 mb-4">Welcome</Text>
          <Text className="text-lg text-gray-600 text-center">
            Sign in to continue to your account
          </Text>
        </View>

        {/* Debug Info Display */}
        {debugInfo ? (
          <View className="bg-gray-100 p-4 rounded-lg mb-4">
            <Text className="text-sm text-gray-700">Debug: {debugInfo}</Text>
          </View>
        ) : null}

        <View className="space-y-4">
          <TouchableOpacity
            onPress={handleGoogleLogin}
            disabled={isLoading}
            className="flex-row items-center justify-center bg-white border-2 border-gray-300 rounded-xl py-4 px-6 shadow-sm"
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#4285F4" />
            ) : (
              <>
                <Ionicons name="logo-google" size={24} color="#4285F4" />
                <Text className="ml-3 text-lg font-semibold text-gray-700">
                  Continue with Google
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <View className="mt-8">
          <Text className="text-sm text-gray-500 text-center">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
