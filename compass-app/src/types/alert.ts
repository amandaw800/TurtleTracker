export type AlertType = "sighting" | "found";

/** One entry in the Alerts tab */
export type TurtleAlert = {
    id: string;
    type: AlertType;
    title: string;
    body: string;
    /** ISO date string */
    createdAt: string;
    /** For sightings: the turtle that was spotted */
    turtleId?: string;
    read: boolean;
};
