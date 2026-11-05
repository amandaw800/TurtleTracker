const EARTH_RADIUS_METERS = 6371000;
const FEET_PER_METER = 3.28084;

type Coordinate = {
    latitude: number;
    longitude: number;
};

function toRadians(degrees: number): number {
    return degrees * Math.PI / 180;
}

/**
 * Gets the straight-line distance between two coordinates using the Haversine formula.
 * @returns The distance in meters
 */
function getDistanceMeters(from: Coordinate, to: Coordinate): number {
    const lat1 = toRadians(from.latitude);
    const lat2 = toRadians(to.latitude);
    const deltaLat = toRadians(to.latitude - from.latitude);
    const deltaLon = toRadians(to.longitude - from.longitude);

    const a = Math.sin(deltaLat / 2) ** 2
        + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return EARTH_RADIUS_METERS * c;
}

/**
 * Gets the direction you'd have to face to walk straight from one coordinate to another.
 * @returns Degrees clockwise from true north (0-360)
 */
function getBearingDegrees(from: Coordinate, to: Coordinate): number {
    const lat1 = toRadians(from.latitude);
    const lat2 = toRadians(to.latitude);
    const deltaLon = toRadians(to.longitude - from.longitude);

    const y = Math.sin(deltaLon) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLon);

    const degrees = Math.atan2(y, x) * 180 / Math.PI;

    // atan2 gives -180 to 180, shift it to 0-360
    return (degrees + 360) % 360;
}

function metersToFeet(meters: number): number {
    return meters * FEET_PER_METER;
}

export { getDistanceMeters, getBearingDegrees, metersToFeet, toRadians, EARTH_RADIUS_METERS };
export type { Coordinate };
