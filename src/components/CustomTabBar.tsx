import React, { useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { ChatModal } from './chat';

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const [isChatModalVisible, setIsChatModalVisible] = useState(false);
  return (
    <View className="bg-transparent p-4">
      <View className="flex-row bg-primary rounded-full px-5 py-3">
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          // Get icon name based on route
          let iconName: keyof typeof Ionicons.glyphMap;
          if (route.name === 'Events') {
            iconName = isFocused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Groups') {
            iconName = isFocused ? 'people' : 'people-outline';
          } else if (route.name === 'Places') {
            iconName = isFocused ? 'location' : 'location-outline';
          } else if (route.name === 'Settings') {
            iconName = isFocused ? 'settings' : 'settings-outline';
          } else {
            iconName = 'help-outline';
          }

          // Render the center + button after the second tab (Groups)
          if (index === 2) {
            return (
              <React.Fragment key={`${route.key}-fragment`}>
                {/* Center + Button */}
                <View className="flex-1 items-center justify-center">
                  <TouchableOpacity
                    className="w-14 h-14 bg-accent rounded-full items-center justify-center shadow-lg"
                    style={
                      {
                        // shadowOffset: { width: 0, height: 4 },
                        // shadowOpacity: 0.3,
                        // shadowRadius: 8,
                        // elevation: 8,
                      }
                    }
                    onPress={() => {
                      setIsChatModalVisible(true);
                    }}
                  >
                    <Ionicons name="add" size={28} className="text-primary" />
                  </TouchableOpacity>
                </View>

                {/* Current tab (Places) */}
                <TouchableOpacity
                  key={route.key}
                  onPress={onPress}
                  className="flex-1 items-center justify-center py-2"
                >
                  <Ionicons
                    name={iconName}
                    size={24}
                    color={isFocused ? '#00d0ff' : '#FFFFFF'}
                  />
                  <Text
                    className={`text-xs mt-1 ${
                      isFocused ? 'text-accent' : 'text-white'
                    }`}
                  >
                    {label as string}
                  </Text>
                </TouchableOpacity>
              </React.Fragment>
            );
          }

          // Regular tab
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              className="flex-1 items-center justify-center py-2"
            >
              <Ionicons
                name={iconName}
                size={24}
                color={isFocused ? '#00d0ff' : '#FFFFFF'}
                className={isFocused ? 'text-accent' : 'text-white'}
              />
              <Text
                className={`text-xs mt-1 ${
                  isFocused ? 'text-accent' : 'text-white'
                }`}
              >
                {label as string}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ChatModal
        visible={isChatModalVisible}
        onClose={() => setIsChatModalVisible(false)}
      />
    </View>
  );
}
