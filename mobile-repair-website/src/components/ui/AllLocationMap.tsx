"use client";

import React, { useState, useCallback, useRef, Fragment } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  MarkerClusterer,
} from "@react-google-maps/api";
// Assuming ILocation definition is correct in the imported file
import { ILocation } from "../Home/Locations";

interface MapProps {
  locations: ILocation[];
  zoom?: number;
}

const containerStyle = {
  width: "100%",
  height: "450px",
  borderRadius: "12px",
};

const AllLocationMap: React.FC<MapProps> = ({ locations, zoom = 10 }) => {
  const [selectedMarker, setSelectedMarker] = useState<ILocation | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);

  // CRITICAL: The onLoad callback is the correct place to access
  // Google Maps objects like LatLngBounds.
  const onLoad = useCallback(
    (map: google.maps.Map) => {
      mapRef.current = map;

      if (locations.length) {
        // Accessing window.google.maps.LatLngBounds is safe here because
        // this callback only runs AFTER the map script is loaded and the component is mounted.
        const bounds = new window.google.maps.LatLngBounds();
        locations.forEach((loc) =>
          bounds.extend({
            lat: loc.location.coordinates[1],
            lng: loc.location.coordinates[0],
          })
        );
        map.fitBounds(bounds);
      }
    },
    [locations]
  );

  // No need for isLoaded checks here, as the parent MapLoader handles it.

  return (
    <GoogleMap mapContainerStyle={containerStyle} onLoad={onLoad} zoom={zoom}>
      <MarkerClusterer>
        {(clusterer) => (
          <Fragment>
            {locations.map((loc) => (
              <Marker
                key={loc._id}
                position={{
                  lat: loc.location.coordinates[1],
                  lng: loc.location.coordinates[0],
                }}
                clusterer={clusterer}
                onClick={() => setSelectedMarker(loc)}
              />
            ))}
          </Fragment>
        )}
      </MarkerClusterer>

      {selectedMarker && (
        <InfoWindow
          position={{
            lat: selectedMarker.location.coordinates[1],
            lng: selectedMarker.location.coordinates[0],
          }}
          onCloseClick={() => setSelectedMarker(null)}
        >
          <div>
            <strong>{selectedMarker.name}</strong>
            <br />
            {selectedMarker.address}
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default React.memo(AllLocationMap);
