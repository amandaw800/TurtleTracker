/** Box around the turtle in the drone photo, as fractions of the photo size (0-1) */
export type DetectionBox = {
    x: number;
    y: number;
    width: number;
    height: number;
};

/** What the drone's turtle detector saw */
export type DroneDetection = {
    /** Bundled image from require(). Later this will be a URL from the backend */
    photo: number;
    /** Where the turtle is in the photo */
    box: DetectionBox;
    /** How sure the detector is that it's a turtle, 0-1 */
    confidence: number;
    /** Credit line for the photo, if it needs one */
    photoCredit?: string;
};

export type Turtle = {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    /** When the drone spotted it, as an ISO date string */
    spottedAt: string;
    /** The drone photo it was spotted in. Missing if there's no photo */
    detection?: DroneDetection;
};
