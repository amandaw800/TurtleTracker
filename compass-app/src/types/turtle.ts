export type Turtle = {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    /** When the drone spotted it, as an ISO date string */
    spottedAt: string;
};
