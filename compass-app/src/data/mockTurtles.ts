import { TurtleAlert } from "@/types/alert";
import { TurtleReport } from "@/types/report";
import { DroneDetection, Turtle } from "@/types/turtle";
import { Coordinate, EARTH_RADIUS_METERS, toRadians } from "@/utils/distance";

// TEMPORARY: mock data until turtles come from the backend.

/** Mock sightings are placed around this point */
export const MOCK_AREA_CENTER = { latitude: 38.83191, longitude: -77.30770 };

const MINUTE = 60 * 1000;

/**
 * Example of what the drone sends when it spots a turtle: a top-down photo of an
 * Eastern box turtle with a box around where the detector found it.
 */
export const MOCK_DETECTION: DroneDetection = {
    photo: require("../../assets/images/box-turtle-aerial.jpg"),
    box: { x: 0.27, y: 0.26, width: 0.48, height: 0.51 },
    confidence: 0.94,
    // Photo license (CC BY-SA 4.0) requires credit
    photoCredit: "Photo: Slknight, CC BY-SA 4.0, via Wikimedia Commons",
};

export const MOCK_TURTLES: Turtle[] = [
    {
        id: "turtle-1",
        name: "Turtle #1",
        latitude: 38.83291,
        longitude: -77.30770,
        spottedAt: new Date(Date.now() - 5 * MINUTE).toISOString(),
        detection: MOCK_DETECTION,
    },
    {
        id: "turtle-2",
        name: "Turtle #2",
        latitude: 38.83150,
        longitude: -77.30610,
        spottedAt: new Date(Date.now() - 22 * MINUTE).toISOString(),
        detection: MOCK_DETECTION,
    },
    {
        id: "turtle-3",
        name: "Turtle #3",
        latitude: 38.83020,
        longitude: -77.30900,
        spottedAt: new Date(Date.now() - 58 * MINUTE).toISOString(),
        detection: MOCK_DETECTION,
    },
];

export const MOCK_ALERTS: TurtleAlert[] = [
    {
        id: "alert-1",
        type: "sighting",
        title: "Turtle spotted by drone",
        body: MOCK_TURTLES[0].name,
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
        body: MOCK_TURTLES[1].name,
        createdAt: MOCK_TURTLES[1].spottedAt,
        turtleId: "turtle-2",
        read: true,
    },
    {
        id: "alert-4",
        type: "sighting",
        title: "Turtle spotted by drone",
        body: MOCK_TURTLES[2].name,
        createdAt: MOCK_TURTLES[2].spottedAt,
        turtleId: "turtle-3",
        read: true,
    },
];

export const MOCK_FINDER_NAMES = ["Jordan", "Sam", "Riley", "Alex", "Casey"];

/** Sample photo for mock reports: a box turtle photographed on the ground */
const MOCK_REPORT_PHOTO = require("../../assets/images/box-turtle-report.jpg");
const MOCK_REPORT_CREDIT = "Photo: Aaron Lucas, CC BY-SA 4.0, via Wikimedia Commons";

const MOCK_REPORT_NOTES = [
    "In the grass by the parking lot, heading toward the creek.",
    "Under the big oak near the trail. Didn't move it.",
    "Sunning itself on the path. Moved it to the side it was facing.",
    "Hiding in the leaves next to the bench.",
];

/** Matches the "Riley found a turtle" alert */
export const MOCK_REPORTS: TurtleReport[] = [
    {
        id: "report-1",
        reporterName: "Riley",
        latitude: 38.83240,
        longitude: -77.30705,
        photos: [MOCK_REPORT_PHOTO],
        notes: MOCK_REPORT_NOTES[0],
        createdAt: new Date(Date.now() - 15 * MINUTE).toISOString(),
        photoCredit: MOCK_REPORT_CREDIT,
    },
];

/** Makes a report as if someone else just found a turtle near `near`. Pass it to addReport */
export function makeMockReport(reporterName: string, near: Coordinate = MOCK_AREA_CENTER): Omit<TurtleReport, "id" | "createdAt"> {
    const position = offsetCoordinate(near, DEMO_MIN_METERS + Math.random() * (DEMO_MAX_METERS - DEMO_MIN_METERS), Math.random() * 360);

    return {
        reporterName,
        latitude: position.latitude,
        longitude: position.longitude,
        photos: [MOCK_REPORT_PHOTO],
        notes: MOCK_REPORT_NOTES[Math.floor(Math.random() * MOCK_REPORT_NOTES.length)],
        photoCredit: MOCK_REPORT_CREDIT,
    };
}

// Each new sighting gets the next number. Numbers aren't reused after a turtle is found.
let nextTurtleNumber = MOCK_TURTLES.length + 1;

// Demo sightings land this far from you, so you can actually walk to them
const DEMO_MIN_METERS = 45;  // about 150 ft
const DEMO_MAX_METERS = 90;  // about 300 ft

/** Moves a coordinate a set distance in a compass direction */
function offsetCoordinate(from: Coordinate, meters: number, bearingDegrees: number): Coordinate {
    const bearing = toRadians(bearingDegrees);
    const north = meters * Math.cos(bearing);
    const east = meters * Math.sin(bearing);

    return {
        latitude: from.latitude + (north / EARTH_RADIUS_METERS) * 180 / Math.PI,
        longitude: from.longitude + (east / (EARTH_RADIUS_METERS * Math.cos(toRadians(from.latitude)))) * 180 / Math.PI,
    };
}

/**
 * Makes a numbered new sighting 150-300 ft from `near` in a random direction.
 * @param near Usually the phone's location, so the demo is walkable. Defaults to MOCK_AREA_CENTER
 */
export function makeMockSighting(near: Coordinate = MOCK_AREA_CENTER): Turtle {
    const number = nextTurtleNumber;
    nextTurtleNumber += 1;

    const meters = DEMO_MIN_METERS + Math.random() * (DEMO_MAX_METERS - DEMO_MIN_METERS);
    const position = offsetCoordinate(near, meters, Math.random() * 360);

    return {
        id: `turtle-${Date.now()}`,
        name: `Turtle #${number}`,
        latitude: position.latitude,
        longitude: position.longitude,
        spottedAt: new Date().toISOString(),
        detection: MOCK_DETECTION,
    };
}
