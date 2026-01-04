"use client";

import { useState } from "react";
import { createTask, updateTask } from "@/services/task.service";

export default function TaskForm({
    task,
    onSuccess,
}: {
    task?: any;
    onSuccess: () => void;
}) {
    const [title, setTitle] = useState(task?.title || "");
    const [description, setDescription] = useState(task?.description || "");
    const [loading, setLoading] = useState(false);

    const submit = async () => {
        setLoading(true);

        if (task) {
            await updateTask(task._id, { title, description });
        } else {
            await createTask({ title, description });
        }

        setLoading(false);
        onSuccess();
    };

    return (
        <>
            <h2 className="text-lg font-semibold mb-4">
                {task ? "Edit Task" : "Create Task"}
            </h2>

            <input
                className="w-full border rounded px-3 py-2 mb-3"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="w-full border rounded px-3 py-2 mb-3"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button
                onClick={submit}
                disabled={loading}
                className="w-full rounded bg-blue-600 py-2 text-white"
            >
                {loading ? "Saving..." : "Save"}
            </button>
        </>
    );
}
