"use client";

import { useEffect, useState } from "react";
import { getTasks } from "@/services/task.service";
import TaskCard from "./TaskCard";
import Permission from "../Permission";
import TaskModal from "./TaskModal";
import TaskForm from "./TaskForm";

export default function TaskList() {
    const [tasks, setTasks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);

    const refresh = () => {
        getTasks().then((res) => setTasks(res.data || []));
        setOpen(false);
    };
    useEffect(() => {
        getTasks()
            .then((res) => setTasks(res || []))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading tasks...</p>;

    return (
        <div className="space-y-4">
            {tasks.map((task) => (
                <TaskCard key={task._id} task={task} />
            ))}
            <Permission roles={["ADMIN", "MANAGER"]}>
                <button
                    onClick={() => setOpen(true)}
                    className="mb-4 rounded bg-green-600 px-4 py-2 text-white"
                >
                    + Create Task
                </button>
            </Permission>

            <TaskModal open={open} onClose={() => setOpen(false)}>
                <TaskForm onSuccess={refresh} />
            </TaskModal>
        </div>
    );
}
