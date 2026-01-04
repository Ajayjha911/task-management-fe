"use client";

import TaskList from "@/components/tasks/TaskList";
import { useAuth } from "@/context/AuthContext";

export default function Dashboard() {
    const { user, logout } = useAuth();

    if (!user) return <p className="p-6">Loading...</p>;

    return (
        <div className=" bg-gray-100">
            {/* Header */}
            <header className="flex items-center justify-between bg-white px-6 py-4 shadow">
                <h1 className="text-xl font-bold">Task Management</h1>
                <button
                    onClick={logout}
                    className="rounded bg-red-500 px-4 py-2 text-white"
                >
                    Logout
                </button>
            </header>

            {/* Content */}
            <main className="p-6">
                <div className="max-w-md rounded bg-white p-6 shadow">
                    <h2 className="text-lg font-semibold">User Info</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Name: <strong>{user.name}</strong>
                    </p>
                    <p className="text-sm text-gray-600">
                        Email: <strong>{user.email}</strong>
                    </p>
                </div>
            </main>
            <div className="p-6">
                <h1 className="text-xl font-bold mb-4">Tasks</h1>
                <TaskList />
            </div>
        </div>
    );
}
