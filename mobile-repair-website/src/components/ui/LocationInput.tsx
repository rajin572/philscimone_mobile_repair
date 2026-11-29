/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState, useRef } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { getGoogleMapKey } from "@/helpers/config/envConfig";
import { Input } from "antd";
import { toast } from "sonner";

const libraries: "places"[] = ["places"];

interface Prediction {
  description: string;
  place_id: string;
  [key: string]: any;
}

const LocationInput = ({
  location,
  setLocation,
}: {
  location: {
    address: string;
    lat: number | null;
    lng: number | null;
  };
  setLocation: React.Dispatch<
    React.SetStateAction<{
      address: string;
      lat: number | null;
      lng: number | null;
    }>
  >;
}) => {
  const [suggestions, setSuggestions] = useState<Prediction[]>([]);
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);
  const [autocompleteService, setAutocompleteService] =
    useState<google.maps.places.AutocompleteService | null>(null);
  const [geocoder, setGeocoder] = useState<google.maps.Geocoder | null>(null);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: getGoogleMapKey() as string,
    libraries,
  });

  useEffect(() => {
    if (isLoaded && window.google?.maps?.places) {
      setAutocompleteService(
        new window.google.maps.places.AutocompleteService()
      );
      setGeocoder(new window.google.maps.Geocoder());
    }
  }, [isLoaded]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocation({ address: value, lat: null, lng: null });
    setHighlightIndex(-1);

    if (!autocompleteService || !value) {
      setSuggestions([]);
      return;
    }

    autocompleteService.getPlacePredictions(
      {
        input: value,
        componentRestrictions: { country: "us" },
      },
      (predictions: google.maps.places.AutocompletePrediction[] | null) => {
        if (predictions) {
          const formatted = predictions.map((p) => ({
            ...p,
            description: p.description.replace(
              /,?\s*(United States|USA)$/i,
              ""
            ),
          }));
          setSuggestions(formatted);
          setShowSuggestions(true);
        } else {
          setSuggestions([]);
        }
      }
    );
  };

  const handleSelect = (prediction: Prediction) => {
    setSuggestions([]);
    setHighlightIndex(-1);
    setShowSuggestions(false);

    if (geocoder) {
      geocoder.geocode({ placeId: prediction.place_id }, (results, status) => {
        if (status === "OK" && results && results[0]) {
          const location = results[0].geometry.location;
          setLocation({
            address: prediction.description,
            lat: location.lat(),
            lng: location.lng(),
          });
        } else {
          toast.error("Something went wrong! Please try again.");
        }
      });
    }
  };

  console.log(location);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev === -1 || prev === 0 ? suggestions.length - 1 : prev - 1
      );
    } else if (e.key === "Enter" && highlightIndex >= 0) {
      e.preventDefault();
      handleSelect(suggestions[highlightIndex]);
    }
  };

  if (loadError) return <div>⚠️ Error loading Google Maps</div>;
  if (!isLoaded) return <div>🌍 Loading Google Maps...</div>;

  return (
    <div ref={containerRef} className="relative w-full">
      <Input
        value={location?.address || ""}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
        placeholder="Search location..."
        className="!px-3 !text-lg border !border-input-color !text-black rounded-lg !bg-base-color !py-2"
      />

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute z-50 bg-white border border-gray-300 rounded-md shadow-md w-full max-h-60 overflow-auto">
          {suggestions.map((s, idx) => (
            <li
              key={s.place_id}
              onClick={() => handleSelect(s)}
              className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                idx === highlightIndex ? "bg-gray-200" : ""
              }`}
            >
              {s.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LocationInput;
