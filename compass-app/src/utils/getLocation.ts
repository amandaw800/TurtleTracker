import * as Location from "expo-location";
import { CardinalDirection } from "../types/cardinalDirection";


/**
 * Gets the location permission from the user.
 * @returns The status of the permission. 
 * With the values "granted", "undetermined" or "denied"
 */
async function getLocationPermission(): Promise<string> {
    const result = await Location.requestForegroundPermissionsAsync();

    return result.status;
}

/**
 * Makes sure location services are on and permission is granted.
 * Throws "services-off" or "permissions-denied" otherwise.
 */
async function ensureLocationReady(): Promise<void> {
    const hasLocationOn = await Location.hasServicesEnabledAsync();

    if (!hasLocationOn) {
        throw new Error("services-off");
    }

    const getLocationPerm = await getLocationPermission();

    if (getLocationPerm !== "granted") {
        throw new Error("permissions-denied");
    }
}

/**
 * Watches the phone's location, calling onUpdate with each new position.
 * @returns The subscription. Call .remove() on it to stop watching.
 */
async function locationUpdater(onUpdate: (location: Location.LocationObject) => void
): Promise<Location.LocationSubscription> {
    await ensureLocationReady();

    const sub = await Location.watchPositionAsync(
        {
            accuracy: Location.Accuracy.BestForNavigation,
            distanceInterval: 0,
            timeInterval: 1000,
        },
        onUpdate
    );

    return sub;
}

/**
 * Gets the phone's location once (instead of watching it).
 */
async function getCurrentLocation(): Promise<Location.LocationObject> {
    await ensureLocationReady();

    return Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
}

/**
 * Watches the direction the phone is facing (compass), calling onUpdate with each new heading.
 * @returns The subscription. Call .remove() on it to stop watching.
 */
async function headingUpdater(onUpdate: (heading: Location.LocationHeadingObject) => void
): Promise<Location.LocationSubscription> {
    await ensureLocationReady();

    const sub = await Location.watchHeadingAsync(onUpdate);

    return sub;
}

/**
 * Converts a heading in degrees (0-360) to one of 8 compass directions.
 */
function getCardinalDirection(degree: number): CardinalDirection {
    const directions: CardinalDirection[] = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

    const index = Math.round(degree / 45) % 8;

    return directions[index];
}


export { locationUpdater, headingUpdater, getCurrentLocation, getCardinalDirection, getLocationPermission };