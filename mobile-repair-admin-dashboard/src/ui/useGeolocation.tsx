import { useState, useEffect } from "react";

// Define the structure for the location data
interface Coordinates {
  latitude: number | null;
  longitude: number | null;
}

interface GeolocationState {
  coords: Coordinates;
  loading: boolean;
  error: GeolocationPositionError | null;
}

const useGeolocation = (): GeolocationState => {
  const [state, setState] = useState<GeolocationState>({
    coords: { latitude: null, longitude: null },
    loading: true,
    error: null,
  });

  useEffect(() => {
    // 1. Check if the Geolocation API is supported
    if (!navigator.geolocation) {
      setState((prevState) => ({
        ...prevState,
        loading: false,
        error: {
          code: 2, // POSITION_UNAVAILABLE
          message: "Geolocation is not supported by your browser.",
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
          // We cast to GeolocationPositionError for type compatibility
        } as GeolocationPositionError,
      }));
      return;
    }

    // 2. Success handler
    const onSuccess = (position: GeolocationPosition) => {
      setState({
        loading: false,
        error: null,
        coords: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        },
      });
    };

    // 3. Error handler
    const onError = (error: GeolocationPositionError) => {
      setState((prevState) => ({
        ...prevState,
        loading: false,
        error,
      }));
    };

    // 4. Request the current position
    // Options for high accuracy and timeout can be set here
    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    // We use watchPosition to automatically update if the user moves,
    // but request once is often better for initial loading.
    // Let's stick with getCurrentPosition for simplicity.
    navigator.geolocation.getCurrentPosition(onSuccess, onError, options);

    // No cleanup necessary for getCurrentPosition, unlike watchPosition
    // If you used watchPosition, you would need to run navigator.geolocation.clearWatch(watchId) in the cleanup return.
  }, []);

  return state;
};

export default useGeolocation;
