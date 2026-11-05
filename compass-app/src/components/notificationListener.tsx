import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { setupNotifications, TurtleNotificationData } from "@/utils/notifications";

/**
 * Asks for notification permission on launch, and opens the right screen when a notification is tapped.
 * Renders nothing.
 */
export default function NotificationListener() {
    // Also covers a tap that opened the app from closed
    const lastResponse = Notifications.useLastNotificationResponse();
    // So the same tap isn't handled twice
    const handledId = useRef<string | null>(null);

    useEffect(() => {
        setupNotifications().catch(() => {
            // Not fatal: the app still works without notifications
        });
    }, []);

    useEffect(() => {
        if (!lastResponse || lastResponse.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) {
            return;
        }

        const id = lastResponse.notification.request.identifier;
        if (handledId.current === id) {
            return;
        }
        handledId.current = id;

        const data = lastResponse.notification.request.content.data as TurtleNotificationData | undefined;

        if (data?.type === "sighting") {
            // Show the drone photo first; tracking starts once the user confirms it's a turtle
            router.push({ pathname: "/sighting/[id]", params: { id: data.turtleId } });
        } else if (data?.type === "found") {
            router.navigate("/reports");
        }
    }, [lastResponse]);

    return null;
}
