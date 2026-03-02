"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
    name: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    signup: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check localStorage for existing session
        try {
            const stored = localStorage.getItem("govexam_user");
            if (stored) {
                setUser(JSON.parse(stored));
            }
        } catch {
            // ignore
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        // Simulate authentication (client-side demo)
        void password; // In production, this would be sent to API
        const userData: User = {
            name: email.split("@")[0].replace(/[^a-zA-Z]/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            email,
        };
        setUser(userData);
        localStorage.setItem("govexam_user", JSON.stringify(userData));
        return true;
    };

    const signup = async (name: string, email: string, password: string): Promise<boolean> => {
        void password; // In production, this would be sent to API
        const userData: User = { name, email };
        setUser(userData);
        localStorage.setItem("govexam_user", JSON.stringify(userData));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("govexam_user");
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}
