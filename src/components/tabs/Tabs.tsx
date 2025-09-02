import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

interface Tab {
  title: string;
  icon?: React.ReactNode;
  count?: number;
  content: React.ReactNode;
}
interface TabProps {
  tabs: Tab[];
}

export const Tabs = ({ tabs }: TabProps) => {
  const [activeTab, setActiveTab] = useState<Tab>(tabs[0]);

  const handleTabPress = (tab: Tab) => {
    setActiveTab(tab);
  };

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="pb-4 w-full"
      >
        <View className="flex-row rounded-lg gap-4 px-4">
          {tabs.map(tab => {
            const hasCount = tab.count !== undefined;

            return (
              <TouchableOpacity
                key={tab.title}
                className={`pl-4 ${hasCount ? 'pt-2 pr-2 pb-2' : 'pt-2 pr-4 pb-2'} rounded-full flex flex-row items-center gap-2 ${
                  activeTab.title === tab.title ? 'bg-primary' : 'bg-white'
                }`}
                onPress={() => handleTabPress(tab)}
              >
                <Text
                  className={`text-center font-semibold leading-6 ${
                    activeTab.title === tab.title
                      ? 'text-white'
                      : 'text-primary'
                  }`}
                >
                  {tab.title}
                </Text>
                {hasCount && (
                  <View className="bg-secondary rounded-full w-8 h-8 flex items-center justify-center">
                    <Text className="text-primary font-semibold">
                      {tab.count !== undefined && tab.count > 99
                        ? '+99'
                        : tab.count}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
      <ScrollView>{activeTab.content}</ScrollView>
    </View>
  );
};
