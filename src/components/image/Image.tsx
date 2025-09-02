import React, { useState } from 'react';
import { View, Text, Image as RNImage } from 'react-native';

export default function Image({ source }: { source: string }): React.ReactNode {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <View className="flex-1 relative max-w-full w-full">
      {imageError ? null : (
        <RNImage
          source={{ uri: source }}
          className="flex-1"
          resizeMode="cover"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          fadeDuration={300}
        />
      )}
      {!imageLoaded && (
        <View className="absolute inset-0 bg-gray-200 justify-center items-center">
          <Text className="text-gray-500">Loading...</Text>
        </View>
      )}
    </View>
  );
}
