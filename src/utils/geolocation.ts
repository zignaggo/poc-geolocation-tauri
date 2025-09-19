import {
  checkPermissions,
  requestPermissions,
  getCurrentPosition,
  watchPosition,
  Position,
  PermissionStatus,
} from "@tauri-apps/plugin-geolocation";
import { signal } from "@preact/signals-react";

export const permissions = signal<PermissionStatus | null>(null);
export const position = signal<Position | null>(null);

export async function initializeGeolocation() {
  console.log("Initializing Geolocation");
  try {
    console.log("Checking permissions");
    permissions.value = await checkPermissions();

    if (
      permissions.value?.location === "prompt" ||
      permissions.value?.location === "prompt-with-rationale"
    ) {
      permissions.value = await requestPermissions(["location"]);
    }

    if (permissions.value?.location === "granted") {
      console.log("Getting current position");
      position.value = await getCurrentPosition({ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
      await watchPosition({ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }, (p) => {
        console.log("Watching position");
        position.value = p;
        console.log(
          `Position: ${p?.coords.latitude}, ${p?.coords.longitude}`
        );
      });
    }
  } catch (error) {
    console.error(`Geolocation initialization failed: ${error}`);
  }
}

initializeGeolocation();
