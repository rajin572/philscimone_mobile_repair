"use client";

import { getGoogleMapKey } from "@/helpers/config/envConfig";
import { useJsApiLoader } from "@react-google-maps/api";
import React from "react";

// Use the environment variable directly here
const libraries: "places"[] = ["places"];

interface MapLoaderProps {
  children: React.ReactNode;
}

export const MapLoader: React.FC<MapLoaderProps> = ({ children }) => {
  const apiKey = getGoogleMapKey();
  // CRITICAL: This hook handles the script injection once for the entire app.
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey as string,
    libraries: libraries,
    language: "en", // Optional: ensures consistency
  });

  if (!apiKey)
    return (
      <div
        style={{
          height: "450px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "1px solid #ccc",
        }}
      >
        Google Maps API key is missing. Check NEXT_PUBLIC_GOOGLE_MAP_KEY.
      </div>
    );
  if (!isLoaded)
    return (
      <div
        style={{
          height: "450px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "1px solid #ccc",
        }}
      >
        Loading map resources...
      </div>
    );

  // Render children (AllLocationMap) only when the API is fully loaded.
  return <>{children}</>;
};
