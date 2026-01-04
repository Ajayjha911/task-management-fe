"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getMe, logoutUser } from "@/services/auth.service";
import { getToken } from "@/utils/auth";

interface AuthContextType {
    user: any;
    loading: boolean;
    logout: () => void;
    setUser: (user: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = getToken();

        if (!token) {
            setLoading(false);
            return;
        }

        getMe()
            .then((res) => {
                setUser(res?.data || res);
            })
            .catch(() => {
                logout();
            })
            .finally(() => setLoading(false));
    }, []);

    const logout = () => {
        logoutUser();
        setUser(null);
        window.location.href = "/login";
    };

    return (
        <AuthContext.Provider value={{ user, loading, logout, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return ctx;
};
