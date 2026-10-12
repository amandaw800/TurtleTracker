import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { useTurtles } from "@/context/turtlesContext";
import { setupNotifications, TurtleNotificationData } from "@/utils/notifications";

/**
 * Asks for notification permission on launch, and opens the right screen when a notification is tapped.
 * Renders nothing.
 */
export default function NotificationListener() {
    const { setTrackedId } = useTurtles();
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
            setTrackedId(data.turtleId);
            router.navigate("/compass");
        } else if (data?.type === "found") {
            router.navigate("/alerts");
        }
    }, [lastResponse, setTrackedId]);

    return null;
}
