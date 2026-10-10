import * as Location from "expo-location";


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
 * Gets the current phone's location
 * @returns 
 */
async function locationUpdater(onUpdate: (location: Location.LocationObject) => void
): Promise<Location.LocationSubscription> {
    const hasLocationOn = await Location.hasServicesEnabledAsync();

    if (!hasLocationOn) {
        throw new Error("services-off");
    }

    const getLocationPerm = await getLocationPermission();

    if (getLocationPerm !== "granted") {
        throw new Error("permissions-denied");
    }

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

export { locationUpdater, getLocationPermission };