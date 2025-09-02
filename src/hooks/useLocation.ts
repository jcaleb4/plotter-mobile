import { useState, useCallback } from 'react';
import * as Location from 'expo-location';

export interface LocationData {
  latitude: number;
  longitude: number;
}

export interface UseLocationReturn {
  location: LocationData | null;
  loading: boolean;
  error: string | null;
  requestLocation: () => Promise<void>;
  resetLocation: () => void;
}

export const useLocation = (): UseLocationReturn => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const requestLocation = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      console.log('Starting location request...');

      // Check if location services are enabled
      const enabled = await Location.hasServicesEnabledAsync();
      console.log('Location services enabled:', enabled);
      if (!enabled) {
        setError(
          'Location services are disabled. Please enable them in your device settings.'
        );
        return;
      }

      // Request permission to access location
      const { status } = await Location.requestForegroundPermissionsAsync();
      console.log('Permission status:', status);
      if (status !== 'granted') {
        setError('Permission to access location was denied');
        return;
      }

      console.log('Getting current location...');
      // Try to get current location with high accuracy first
      let currentLocation;
      try {
        currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
      } catch (highAccuracyError) {
        console.log(
          'High accuracy failed, trying with balanced accuracy...',
          highAccuracyError
        );
        // Fallback to balanced accuracy if high accuracy fails
        currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
      }

      console.log('Location received:', currentLocation.coords);
      const newLocation = {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      };
      setLocation(newLocation);
      console.log('Location state updated:', newLocation);
    } catch (err) {
      console.error('Location error:', err);
      if (err instanceof Error) {
        if (
          err.message.includes('timeout') ||
          err.message.includes('TIMEOUT')
        ) {
          setError(
            'Location request timed out. Please try again or check your GPS signal.'
          );
        } else if (
          err.message.includes('denied') ||
          err.message.includes('DENIED')
        ) {
          setError(
            'Location permission was denied. Please enable location access in settings.'
          );
        } else {
          setError(`Location error: ${err.message}`);
        }
      } else {
        setError('Failed to get location. Please try again.');
      }
    } finally {
      console.log('Setting loading to false');
      setLoading(false);
    }
  }, []);

  const resetLocation = useCallback(() => {
    console.log('Resetting location state...');
    setLocation(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    location,
    loading,
    error,
    requestLocation,
    resetLocation,
  };
};
