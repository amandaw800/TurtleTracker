import { TurtleAlert } from "@/types/alert";
import { Turtle } from "@/types/turtle";

// TEMPORARY: mock data until turtles come from the backend.

/** Mock sightings are placed around this point */
export const MOCK_AREA_CENTER = { latitude: 38.83191, longitude: -77.30770 };

const MINUTE = 60 * 1000;

export const MOCK_TURTLES: Turtle[] = [
    {
        id: "turtle-1",
        name: "Turtle by the north pond",
        latitude: 38.83291,
        longitude: -77.30770,
        spottedAt: new Date(Date.now() - 5 * MINUTE).toISOString(),
    },
    {
        id: "turtle-2",
        name: "Turtle near the trail",
        latitude: 38.83150,
        longitude: -77.30610,
        spottedAt: new Date(Date.now() - 22 * MINUTE).toISOString(),
    },
    {
        id: "turtle-3",
        name: "Turtle in the creek",
        latitude: 38.83020,
        longitude: -77.30900,
        spottedAt: new Date(Date.now() - 58 * MINUTE).toISOString(),
    },
];

export const MOCK_ALERTS: TurtleAlert[] = [
    {
        id: "alert-1",
        type: "sighting",
        title: "Turtle spotted by drone",
        body: "Turtle by the north pond",
        createdAt: MOCK_TURTLES[0].spottedAt,
        turtleId: "turtle-1",
        read: false,
    },
    {
        id: "alert-2",
        type: "found",
        title: "Riley found a turtle",
        body: "",
        createdAt: new Date(Date.now() - 15 * MINUTE).toISOString(),
        read: true,
    },
    {
        id: "alert-3",
        type: "sighting",
        title: "Turtle spotted by drone",
        body: "Turtle near the trail",
        createdAt: MOCK_TURTLES[1].spottedAt,
        turtleId: "turtle-2",
        read: true,
    },
    {
        id: "alert-4",
        type: "sighting",
        title: "Turtle spotted by drone",
        body: "Turtle in the creek",
        createdAt: MOCK_TURTLES[2].spottedAt,
        turtleId: "turtle-3",
        read: true,
    },
];

export const MOCK_FINDER_NAMES = ["Jordan", "Sam", "Riley", "Alex", "Casey"];

const MOCK_PLACES = ["by the pond", "near the trail", "in the creek", "on the log", "by the bridge"];

/** Makes a random new sighting within about 1,000 ft of MOCK_AREA_CENTER */
export function makeMockSighting(): Turtle {
    const place = MOCK_PLACES[Math.floor(Math.random() * MOCK_PLACES.length)];

    return {
        id: `turtle-${Date.now()}`,
        name: `Turtle ${place}`,
        latitude: MOCK_AREA_CENTER.latitude + (Math.random() - 0.5) * 0.005,
        longitude: MOCK_AREA_CENTER.longitude + (Math.random() - 0.5) * 0.005,
        spottedAt: new Date().toISOString(),
    };
}
