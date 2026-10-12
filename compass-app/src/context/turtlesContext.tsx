import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import { MOCK_ALERTS, MOCK_TURTLES } from "@/data/mockTurtles";
import { TurtleAlert } from "@/types/alert";
import { Turtle } from "@/types/turtle";

/** Special tracked id meaning "use coordinates typed in by hand" */
export const CUSTOM_TARGET_ID = "custom";

type NewAlert = Pick<TurtleAlert, "type" | "title" | "body" | "turtleId">;

type TurtlesContextValue = {
    /** Turtles that have been spotted and not found yet */
    turtles: Turtle[];
    /** The turtle the compass points to, CUSTOM_TARGET_ID, or null for none */
    trackedId: string | null;
    setTrackedId: (id: string | null) => void;
    addTurtle: (turtle: Turtle) => void;
    /** Removes a turtle once it's been found */
    removeTurtle: (id: string) => void;
    /** Alert history for the Alerts tab, newest first */
    alerts: TurtleAlert[];
    addAlert: (alert: NewAlert) => void;
    markAllAlertsRead: () => void;
};

const TurtlesContext = createContext<TurtlesContextValue | null>(null);

/**
 * Shares the turtle list, which one is being tracked, and the alert history between every screen.
 * Later these will be loaded from the backend instead of mock data.
 */
export function TurtlesProvider({ children }: { children: ReactNode }) {
    const [turtles, setTurtles] = useState<Turtle[]>(MOCK_TURTLES);
    const [trackedId, setTrackedId] = useState<string | null>(null);
    const [alerts, setAlerts] = useState<TurtleAlert[]>(MOCK_ALERTS);

    function addTurtle(turtle: Turtle) {
        // Newest first
        setTurtles((current) => [turtle, ...current]);
    }

    function removeTurtle(id: string) {
        setTurtles((current) => current.filter((turtle) => turtle.id !== id));
        // Stop tracking it if it was the tracked one
        setTrackedId((current) => (current === id ? null : current));
    }

    function addAlert(alert: NewAlert) {
        const fullAlert: TurtleAlert = {
            ...alert,
            id: `alert-${Date.now()}`,
            createdAt: new Date().toISOString(),
            read: false,
        };
        setAlerts((current) => [fullAlert, ...current]);
    }

    // useCallback keeps this the same function between renders, since the Alerts tab runs it in an effect
    const markAllAlertsRead = useCallback(() => {
        setAlerts((current) =>
            // Return the same list if nothing changed, so it doesn't cause a re-render
            current.some((alert) => !alert.read) ? current.map((alert) => ({ ...alert, read: true })) : current
        );
    }, []);

    return (
        <TurtlesContext.Provider
            value={{ turtles, trackedId, setTrackedId, addTurtle, removeTurtle, alerts, addAlert, markAllAlertsRead }}
        >
            {children}
        </TurtlesContext.Provider>
    );
}

export function useTurtles(): TurtlesContextValue {
    const value = useContext(TurtlesContext);

    if (!value) {
        throw new Error("useTurtles must be used inside TurtlesProvider");
    }

    return value;
}
