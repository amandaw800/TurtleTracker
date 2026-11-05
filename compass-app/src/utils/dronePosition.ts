import { Coordinate, EARTH_RADIUS_METERS, toRadians } from "@/utils/distance";

/** What the drone knows at the moment it takes the photo the turtle is in */
type DroneSnapshot = {
    /** Drone GPS position */
    latitude: number;
    longitude: number;
    /** Height above the ground (not above sea level) in meters */
    altitudeMeters: number;
    /** Direction the drone/camera faces, degrees clockwise from true north */
    headingDegrees: number;
    /**
     * How far the camera tilts down from the horizon, in degrees.
     * 90 = straight down. DJI reports straight down as -90, so pass Math.abs() of it.
     */
    cameraPitchDegrees: number;
    /** Camera horizontal field of view in degrees */
    horizontalFovDegrees: number;
    /** Image size in pixels */
    imageWidth: number;
    imageHeight: number;
};

/** Where the turtle shows up in the image (pixels, 0,0 = top-left corner) */
type PixelPoint = {
    x: number;
    y: number;
};

/**
 * Works out a turtle's GPS position from where it appears in a drone photo.
 * Assumes flat ground, a level drone (no roll), and no lens distortion.
 * @returns The turtle's coordinate, or null if that pixel points at or above the horizon
 */
function getTurtleCoordinate(drone: DroneSnapshot, pixel: PixelPoint): Coordinate | null {
    // Focal length in pixels, from the field of view
    const focal = (drone.imageWidth / 2) / Math.tan(toRadians(drone.horizontalFovDegrees) / 2);

    // How far the turtle is from the image center (right and down are positive)
    const dx = pixel.x - drone.imageWidth / 2;
    const dy = pixel.y - drone.imageHeight / 2;

    // Direction from the camera to the turtle, in forward / right / down terms
    const pitch = toRadians(drone.cameraPitchDegrees);
    const forward = focal * Math.cos(pitch) - dy * Math.sin(pitch);
    const right = dx;
    const down = focal * Math.sin(pitch) + dy * Math.cos(pitch);

    if (down <= 0) {
        return null;
    }

    // Stretch that direction until it hits the ground
    const scale = drone.altitudeMeters / down;
    const groundForward = forward * scale;
    const groundRight = right * scale;

    // Turn forward/right into north/east using the drone's heading
    const heading = toRadians(drone.headingDegrees);
    const north = groundForward * Math.cos(heading) - groundRight * Math.sin(heading);
    const east = groundForward * Math.sin(heading) + groundRight * Math.cos(heading);

    // Turn the meter offsets into a new latitude/longitude
    const droneLat = toRadians(drone.latitude);
    const deltaLat = north / EARTH_RADIUS_METERS;
    const deltaLon = east / (EARTH_RADIUS_METERS * Math.cos(droneLat));

    return {
        latitude: drone.latitude + deltaLat * 180 / Math.PI,
        longitude: drone.longitude + deltaLon * 180 / Math.PI,
    };
}

export { getTurtleCoordinate };
export type { DroneSnapshot, PixelPoint };
