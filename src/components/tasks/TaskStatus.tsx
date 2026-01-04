"use client";

import { updateTaskStatus } from "@/services/task.service";
import Permission from "../Permission";

const statuses = ["TODO", "IN_PROGRESS", "DONE"];

export default function TaskStatus({ task }: { task: any }) {
    const changeStatus = async (e: any) => {
        await updateTaskStatus(task._id, e.target.value);
        window.location.reload();
    };

    return (
        <Permission roles={["ADMIN", "MANAGER", "DEVELOPER"]}>
            <select
                value={task.status}
                onChange={changeStatus}
                className="border rounded px-2 py-1 text-sm"
            >
                {statuses.map((s) => (
                    <option key={s} value={s}>
                        {s}
                    </option>
                ))}
            </select>
        </Permission>
    );
}
