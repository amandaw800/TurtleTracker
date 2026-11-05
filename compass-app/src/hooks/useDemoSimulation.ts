import { useTurtles } from "@/context/turtlesContext";
import { MOCK_FINDER_NAMES, makeMockReport, makeMockSighting } from "@/data/mockTurtles";
import { getCurrentLocation } from "@/utils/getLocation";
import { AlertMessage, foundMessage, sendLocalNotification, setupNotifications, sightingMessage } from "@/utils/notifications";

// TEMPORARY: fakes what the drone and the backend will do, so the app can be demoed without them.

/** The phone's location, or undefined so the mock data falls back to the test area */
async function currentCoords() {
    return getCurrentLocation().then((loc) => loc.coords).catch(() => undefined);
}

/**
 * Functions that fake a drone sighting or another volunteer's find,
 * each adding an alert and sending a phone notification.
 */
export function useDemoSimulation() {
    const { addTurtle, addAlert, addReport } = useTurtles();

    async function sendAlert(message: AlertMessage, delaySeconds: number, turtleId?: string) {
        addAlert({ type: message.data.type, title: message.title, body: message.body, turtleId });

        const allowed = await setupNotifications().catch(() => false);
        if (allowed) {
            await sendLocalNotification(message, delaySeconds);
        }
    }

    /** The drone spots a turtle 150-300 ft from the phone */
    async function simulateSighting(delaySeconds = 0) {
        const turtle = makeMockSighting(await currentCoords());
        addTurtle(turtle);
        await sendAlert(sightingMessage(turtle), delaySeconds, turtle.id);
    }

    /** Another volunteer finds a turtle and submits a report */
    async function simulateFind(delaySeconds = 0) {
        const name = MOCK_FINDER_NAMES[Math.floor(Math.random() * MOCK_FINDER_NAMES.length)];
        addReport(makeMockReport(name, await currentCoords()));
        await sendAlert(foundMessage(name), delaySeconds);
    }

    return { simulateSighting, simulateFind };
}
