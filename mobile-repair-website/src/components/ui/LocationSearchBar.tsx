/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGeolocation } from "@/hook/useGeolocation";
import { useJsApiLoader, StandaloneSearchBox } from "@react-google-maps/api";
import { IoMdSearch } from "react-icons/io";
import { Button, Input } from "antd";
import { TbLoader2 } from "react-icons/tb";
import { CiMapPin } from "react-icons/ci";
import { IoClose } from "react-icons/io5";
import { getGoogleMapKey } from "@/helpers/config/envConfig";

interface LocationSearchBarProps {
  onLocationSelect?: (location: {
    address: string;
    lat: number;
    lng: number;
  }) => void;
}

const LocationSearchBar = ({ onLocationSelect }: LocationSearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<
    Array<{
      name: string;
      address: string;
      lat: number;
      lng: number;
    }>
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const { position, error } = useGeolocation();

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: getGoogleMapKey() as string,
    libraries: ["places"],
  });

  // Handle places search
  const handlePlacesChanged = () => {
    if (searchBoxRef.current) {
      setIsLoading(true);
      const places = searchBoxRef.current.getPlaces();

      if (places && places.length > 0) {
        // Convert Google Places results to our format
        const newSearchResults = places.map((place) => {
          setSearchQuery(place.formatted_address || "");
          return {
            name: place.name || "",
            address: place.formatted_address || "",
            lat: place.geometry?.location?.lat() || 0,
            lng: place.geometry?.location?.lng() || 0,
          };
        });
        setSearchResults(newSearchResults);
        console.log("newSearchResults", newSearchResults);
      }
      setIsLoading(false);
    }
  };

  // Handle click outside to close search results
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle location selection
  const handleSelectLocation = (location: {
    name: string;
    address: string;
    lat: number;
    lng: number;
  }) => {
    setSearchQuery(location.address);
    setIsSearchFocused(false);

    if (onLocationSelect) {
      onLocationSelect({
        address: location.address,
        lat: location.lat,
        lng: location.lng,
      });
    }
  };

  // Use current location
  const handleUseCurrentLocation = async () => {
    if (position) {
      setIsLoading(true);
      try {
        // Perform reverse geocoding to get address
        if (isLoaded && window.google) {
          const geocoder = new window.google.maps.Geocoder();
          const response = await geocoder.geocode({
            location: { lat: position.lat, lng: position.lng },
          });

          if (response.results && response.results[0]) {
            const place = response.results[0];
            const address =
              place.formatted_address ||
              `${position.lat.toFixed(6)}, ${position.lng.toFixed(6)}`;

            // Set a dynamic name, like "Current Location in [City Name]"
            const name =
              place.address_components &&
              place.address_components.find((component: any) =>
                component.types.includes("locality")
              )?.long_name;

            console.log("From Current Location", {
              name: name || "",
              address,
              lat: position.lat,
              lng: position.lng,
            });

            setSearchQuery(address);
            setIsSearchFocused(false);
            setSearchResults([
              {
                name: name || "",
                address,
                lat: position.lat,
                lng: position.lng,
              },
            ]);

            if (onLocationSelect) {
              onLocationSelect({
                address,
                lat: position.lat,
                lng: position.lng,
              });
            }
          }
        }
      } catch (error) {
        console.error("Error during reverse geocoding:", error);
      } finally {
        setIsLoading(false);
      }
    } else if (error) {
      console.error("Error getting current location:", error);
      // You could show an error message to the user here
    }
  };

  const router = useRouter();

  // Handle search submit
  const handleFindFood = () => {
    console.log("Finding food near:", searchResults);
    // If there's a selected location, use it
    if (searchResults.length > 0) {
      handleSelectLocation(searchResults[0]);
      router.push(
        `/restaurants?lat=${searchResults[0]?.lat}&lng=${searchResults[0]?.lng}`
      );
    }

    // Otherwise, just use the search query as is
    console.log("Finding food near:", searchQuery);
  };

  return (
    <div className="relative" ref={searchContainerRef}>
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-grow">
          {isLoaded ? (
            <StandaloneSearchBox
              onLoad={(ref) => (searchBoxRef.current = ref)}
              onPlacesChanged={handlePlacesChanged}
            >
              <div className="relative">
                <IoMdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Enter your location"
                  className="pl-10 pr-24 h-12 border-gray-300 rounded-md"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                />
                {searchQuery && (
                  <Button
                    className="absolute right-20 top-1/2 -translate-y-1/2 hover:bg-transparent !p-0"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchResults([]);
                    }}
                  >
                    <IoClose className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-primary/90 hover:bg-transparent !p-0 cursor-pointer"
                  onClick={handleUseCurrentLocation}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <TbLoader2 className="!h-3 !w-3 -animate-spin -mr-1" />
                  ) : (
                    <CiMapPin className="h-5 w-5 -mr-1" />
                  )}
                  <span className="text-xs">Locate me</span>
                </Button>
              </div>
            </StandaloneSearchBox>
          ) : (
            <div className="relative">
              <IoMdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Enter your location"
                className="pl-10 pr-24 h-12 border-gray-300 rounded-md"
                disabled
              />
              <Button
                className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-primary/90 hover:bg-transparent p-1"
                disabled
              >
                <CiMapPin className="h-5 w-5 mr-1" />
                <span className="text-xs">Locate me</span>
              </Button>
            </div>
          )}
        </div>
        <Button
          className="bg-primary hover:bg-primary/90 h-12 px-8 font-medium btn-animation cursor-pointer disabled:!cursor-not-allowed"
          onClick={handleFindFood}
          disabled={isLoading || !searchQuery}
        >
          Find Food
        </Button>
      </div>

      {/* Search Results Dropdown */}
      {isSearchFocused && searchResults.length > 0 && (
        <div className="absolute z-10 mt-1 w-full sm:w-[calc(100%-132px)] bg-white rounded-md shadow-lg border overflow-hidden">
          <ul className="max-h-60 overflow-auto divide-y">
            {searchResults.map((result, index) => (
              <li key={index}>
                <button
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-start"
                  onClick={() => handleSelectLocation(result)}
                >
                  <CiMapPin className="h-5 w-5 mr-2 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">{result.name}</p>
                    <p className="text-sm text-gray-500 truncate">
                      {result.address}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Loading State */}
      {isSearchFocused && isLoading && searchResults.length === 0 && (
        <div className="absolute z-10 mt-1 w-full sm:w-[calc(100%-132px)] bg-white rounded-md shadow-lg border p-4 flex justify-center items-center">
          <TbLoader2 className="h-5 w-5 animate-spin text-primary mr-2" />
          <span>Searching...</span>
        </div>
      )}

      {/* No Results State */}
      {isSearchFocused &&
        !isLoading &&
        searchQuery &&
        searchResults.length === 0 && (
          <div className="absolute z-10 mt-1 w-full sm:w-[calc(100%-132px)] bg-white rounded-md shadow-lg border p-4 text-center">
            <p className="text-gray-500">
              No locations found. Try a different search.
            </p>
          </div>
        )}
    </div>
  );
};

export default LocationSearchBar;
