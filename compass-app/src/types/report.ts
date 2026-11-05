/** A submitted "I found a turtle" report */
export type TurtleReport = {
    id: string;
    /** First name of whoever sent it */
    reporterName: string;
    /** Name of the tracked turtle it was for, if any */
    turtleName?: string;
    latitude: number;
    longitude: number;
    /** Photo file URIs, or bundled require() images for mock data */
    photos: (string | number)[];
    notes: string;
    /** ISO date string */
    createdAt: string;
    /** Credit line for the photos, if they need one */
    photoCredit?: string;
};
