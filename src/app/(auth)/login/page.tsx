"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/auth.service";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
    const router = useRouter();
    const { setUser } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        const res = await loginUser({ email, password });

        if (!res?.data?.token) {
            setError(res.message || "Login failed");
            return;
        }

        // 🔥 THIS was missing
        setUser(res.data.user);

        router.push("/dashboard");
    };

    return (
        <div className="max-w-sm mx-auto mt-20 space-y-4">
            <h1 className="text-xl font-bold">Login</h1>

            <input
                placeholder="Email"
                className="border p-2 w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="border p-2 w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="text-red-500">{error}</p>}

            <button
                onClick={handleLogin}
                className="bg-black text-white px-4 py-2 w-full"
            >
                Login
            </button>
        </div>
    );
}
