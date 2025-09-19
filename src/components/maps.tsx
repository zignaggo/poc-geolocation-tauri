import { memo, forwardRef, useState, useEffect } from "react";
import { AdvancedMarker, APIProvider, Map, Pin } from "@vis.gl/react-google-maps";
import { cn } from "../utils/cn";

type PropsMaps = {
  position: {
    lat: number;
    lng: number;
  };
  className?: string;
};

const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID;
const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const _Maps = forwardRef<any, PropsMaps>(function Maps({ position, className }: PropsMaps, ref) {
  const [center, setCenter] = useState(position);

  useEffect(() => {
    setCenter(position);
  }, [position.lat, position.lng]);

  return (
    <APIProvider apiKey={API_KEY}>
      <div ref={ref} className={cn("w-full h-[400px]", className)}>
        <Map
          center={center}
          onCameraChanged={(event) => setCenter(event.detail.center)}
          defaultZoom={16}
          mapId={MAP_ID}
          fullscreenControl={false}
        >
          <AdvancedMarker position={position}>
            <Pin background="red"  />
          </AdvancedMarker>
        </Map>
      </div>
    </APIProvider>
  );
});

export const Maps = memo(_Maps);
