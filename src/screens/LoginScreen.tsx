import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import { useSSO } from '@clerk/clerk-expo';
import { useWarmUpBrowser } from '../hooks/useWarmUpBrowser';

// Handle any pending authentication sessions
WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  useWarmUpBrowser();
  const [isLoading, setIsLoading] = useState(false);
  const { startSSOFlow } = useSSO();

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: 'oauth_google',
        redirectUrl: AuthSession.makeRedirectUri({
          scheme: 'ploter', // Use the scheme from your app.json
          path: 'oauth-callback', // Optional: add a specific path
        }),
      });

      if (createdSessionId) {
        console.log('Session created', createdSessionId);
        setActive?.({ session: createdSessionId });
        // Token will be automatically handled by AppNavigator
      } else {
        console.log('No session created - SSO flow will handle sign-in');
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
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

        <View className="space-y-4">
          <TouchableOpacity
            onPress={handleLogin}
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
