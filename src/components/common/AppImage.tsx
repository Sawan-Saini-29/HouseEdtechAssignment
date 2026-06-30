import React, { useState, useCallback } from 'react';
import { View, ActivityIndicator, type StyleProp, type ViewStyle } from 'react-native';
import { Image, type ImageProps } from 'expo-image';
import { useAppTheme } from '@/theme';

interface AppImageProps extends Omit<ImageProps, 'source'> {
  uri: string;
  width?: number | `${number}%`;
  height?: number;
  flex?: number;
  aspectRatio?: number;
  borderRadius?: number;
  showLoader?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export const AppImage: React.FC<AppImageProps> = React.memo(
  ({
    uri,
    width,
    height,
    flex,
    aspectRatio,
    borderRadius = 0,
    showLoader = true,
    style,
    containerStyle,
    ...props
  }) => {
    const { theme } = useAppTheme();
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const handleLoadStart = useCallback(() => setIsLoading(true), []);
    const handleLoadEnd = useCallback(() => setIsLoading(false), []);
    const handleError = useCallback(() => {
      setIsLoading(false);
      setHasError(true);
    }, []);

    const containerStyles: ViewStyle = {
      width: width ?? (flex || aspectRatio ? '100%' : undefined),
      height,
      flex,
      aspectRatio,
      borderRadius,
      overflow: 'hidden',
    };

    return (
      <View style={[containerStyles, containerStyle, style]}>
        <Image
          source={{ uri }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={300}
          cachePolicy="memory-disk"
          recyclingKey={uri}
          onLoadStart={handleLoadStart}
          onLoadEnd={handleLoadEnd}
          onError={handleError}
          {...props}
        />
        {showLoader && isLoading && !hasError && (
          <View
            className="absolute inset-0 items-center justify-center"
            style={{ backgroundColor: theme.colors.skeleton }}
          >
            <ActivityIndicator size="small" color={theme.colors.primary} />
          </View>
        )}
        {hasError && (
          <View
            className="absolute inset-0 items-center justify-center"
            style={{ backgroundColor: theme.colors.card }}
          />
        )}
      </View>
    );
  }
);

AppImage.displayName = 'AppImage';
