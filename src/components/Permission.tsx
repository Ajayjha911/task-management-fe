"use client";

import { useAuth } from "@/context/AuthContext";

interface PermissionProps {
    roles: Array<"ADMIN" | "MANAGER" | "DEVELOPER">;
    children: React.ReactNode;
}

export default function Permission({ roles, children }: PermissionProps) {
    const { user, loading } = useAuth();

    if (loading) return null;
    if (!user) return null;

    if (!roles.includes(user.role)) {
        return null;
    }

    return <>{children}</>;
}
