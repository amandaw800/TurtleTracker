import { getLocationPermission, locationUpdater } from "@/utils/getLocation"
import * as Location from "expo-location";
import { Alert, Text, View } from 'react-native';
import { useEffect, useState } from 'react';

export default function CompassPage() {

    const [location, setLocation] = useState<Location.LocationObject | null>(null);

    useEffect(() => {
        let sub: Location.LocationSubscription | null = null;

        async function startGPS() {
            try {
                sub = await locationUpdater(setLocation);
            } catch (error) {
                if (error instanceof Error) {
                    if (error.message === "services-off") {
                        Alert.alert("Location is off.", "Please turn on Location Services to locate turtles.");
                    } else if (error.message === "permissions-denied") {
                        Alert.alert("Location needed", "Please allow location access to start locating turtles.");
                    } else {
                        Alert.alert("Someting went wrong", "Couldn't get your location. Please try again.");
                    }

                } else {
                    Alert.alert("Someting went wrong", "Couldn't get your location. Please try again.");
                }

            }
        }
        startGPS();
        return () => {
            sub?.remove();
        };
    }, []);

    return (
        <View>
            <Text>
                Latitude: {location?.coords.latitude.toFixed(5)}
                Longtitude: {location?.coords.longitude.toFixed(5)}

            </Text>

        </View>

    )


}



