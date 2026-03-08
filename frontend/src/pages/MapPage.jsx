import React, { useState, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, DirectionsRenderer } from '@react-google-maps/api';
import useRideStore from '../store/rideStore';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;


const defaultCenter = { lat: 46.7712, lng: 23.6236 };

const mapContainerStyle = {
  width: '100%',
  height: '100vh',
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
};

function MapPage() {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

  const [currentPosition, setCurrentPosition] = useState(defaultCenter);
  const [directions, setDirections] = useState(null);
  
  const currentRide = useRideStore((state) => state.currentRide);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setCurrentPosition(pos);
        },
        (error) => {
          console.log("Eroare la geolocație: ", error);
        }
      );
    }
  }, []);

  useEffect(() => {
    if (currentRide && currentRide.start && currentRide.end) {
      setDirections(null);

      const timer = setTimeout(() => {
        
        if (!window.google) return;

        const directionsService = new window.google.maps.DirectionsService();

        directionsService.route(
          {
            origin: currentRide.start,      
            destination: currentRide.end,   
            travelMode: window.google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status === window.google.maps.DirectionsStatus.OK) {
              setDirections(result); 
            } else {
              console.error(`Eroare la calcularea rutei: ${status}`);
            }
          }
        );
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [currentRide]);


  if (!isLoaded) return <div>Se încarcă harta...</div>;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={currentPosition}
        zoom={15}
        options={mapOptions}
      >
        <MarkerF position={currentPosition} />

        {directions && (
          <DirectionsRenderer 
            directions={directions}
            options={{
              polylineOptions: { 
                strokeColor: "#16d242ff",
                strokeWeight: 5
              },
              suppressMarkers: false
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}

export default MapPage;