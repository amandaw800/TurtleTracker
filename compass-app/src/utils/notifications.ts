import * as Notifications from "expo-notifications";
import { AndroidImportance } from "expo-notifications";
import { Platform } from "react-native";
import { Turtle } from "@/types/turtle";

const CHANNEL_ID = "turtle-alerts";

/** What a turtle notification carries, so tapping it can open the right screen */
type TurtleNotificationData =
    | { type: "sighting"; turtleId: string }
    | { type: "found" };

// Show notifications even while the app is open (otherwise they're silently dropped)
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

/**
 * Sets up the Android channel and asks for permission.
 * @returns Whether notifications are allowed
 */
async function setupNotifications(): Promise<boolean> {
    if (Platform.OS === "android") {
        // Android 8+ needs a channel; HIGH makes it pop up as a banner
        await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
            name: "Turtle alerts",
            importance: AndroidImportance.HIGH,
        });
    }

    const current = await Notifications.getPermissionsAsync();

    if (current.granted) {
        return true;
    }

    const result = await Notifications.requestPermissionsAsync();

    return result.granted;
}

type AlertMessage = {
    title: string;
    body: string;
    data: TurtleNotificationData;
};

/** Text for "the drone spotted a turtle", used for both the notification and the Alerts tab */
function sightingMessage(turtle: Turtle): AlertMessage {
    return {
        title: "Turtle spotted by drone",
        body: turtle.name,
        data: { type: "sighting", turtleId: turtle.id },
    };
}

/** Text for "xyz found a turtle", used for both the notification and the Alerts tab */
function foundMessage(finderName: string): AlertMessage {
    return {
        title: `${finderName} found a turtle`,
        body: "",
        data: { type: "found" },
    };
}

/**
 * Shows a notification on this phone.
 * TEMPORARY: once the backend exists, it will send real push notifications to everyone instead.
 * @param delaySeconds Wait before showing it, so you have time to lock your phone and see it arrive
 */
async function sendLocalNotification(message: AlertMessage, delaySeconds = 0) {
    await Notifications.scheduleNotificationAsync({
        content: message,
        trigger: delaySeconds > 0
            ? { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: delaySeconds, channelId: CHANNEL_ID }
            : { channelId: CHANNEL_ID },
    });
}

export { setupNotifications, sightingMessage, foundMessage, sendLocalNotification };
export type { TurtleNotificationData, AlertMessage };
