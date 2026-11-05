import { createContext, ReactNode, useContext, useState } from "react";

type AuthContextValue = {
    /** First name shown in the app, or null when signed out */
    userName: string | null;
    signIn: (email: string) => void;
    signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/** "riley.smith@school.edu" -> "Riley" */
function nameFromEmail(email: string): string {
    const first = email.split("@")[0].split(/[._-]/)[0];

    return first.charAt(0).toUpperCase() + first.slice(1);
}

/**
 * MOCK sign-in for the demo: any email and password works, nothing is checked or saved.
 * Signing in again is needed after the app restarts.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
    const [userName, setUserName] = useState<string | null>(null);

    function signIn(email: string) {
        setUserName(nameFromEmail(email.trim()) || "Volunteer");
    }

    function signOut() {
        setUserName(null);
    }

    return <AuthContext.Provider value={{ userName, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
    const value = useContext(AuthContext);

    if (!value) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return value;
}
