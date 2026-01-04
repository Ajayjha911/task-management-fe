"use client";

import Permission from "../Permission";
import { deleteTask } from "@/services/task.service";
import { useState } from "react";
import TaskModal from "./TaskModal";
import TaskForm from "./TaskForm";

export default function TaskActions({ task }: { task: any }) {
    const [editOpen, setEditOpen] = useState(false);

    const remove = async () => {
        if (confirm("Delete task?")) {
            await deleteTask(task._id);
            window.location.reload();
        }
    };

    return (
        <>
            <Permission roles={["ADMIN", "MANAGER"]}>
                <div className="flex gap-3 mt-2 text-sm">
                    <button
                        onClick={() => setEditOpen(true)}
                        className="text-blue-600 hover:underline"
                    >
                        Edit
                    </button>

                    <button
                        onClick={remove}
                        className="text-red-600 hover:underline"
                    >
                        Delete
                    </button>
                </div>
            </Permission>

            <TaskModal open={editOpen} onClose={() => setEditOpen(false)}>
                <TaskForm task={task} onSuccess={() => window.location.reload()} />
            </TaskModal>
        </>
    );
}
