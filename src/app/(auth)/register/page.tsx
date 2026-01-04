"use client";

import { useState } from "react";
import { registerUser } from "@/services/auth.service";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const submit = async () => {
        const res = await registerUser(form);

        if (res.success) {
            router.push("/login");
        } else {
            alert(res.message || "Registration failed");
        }
    };

    return (
        <div className="mx-auto mt-20 max-w-sm space-y-4">
            <h1 className="text-center text-2xl font-bold">Register</h1>

            <input
                className="w-full rounded border px-4 py-2"
                placeholder="Name"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
                className="w-full rounded border px-4 py-2"
                placeholder="Email"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
                type="password"
                className="w-full rounded border px-4 py-2"
                placeholder="Password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button
                onClick={submit}
                className="w-full rounded bg-green-600 py-2 text-white hover:bg-green-700"
            >
                Register
            </button>

            <p className="text-center text-sm">
                Already have an account?{" "}
                <a href="/login" className="text-blue-600 underline">
                    Login
                </a>
            </p>
        </div>
    );
}
