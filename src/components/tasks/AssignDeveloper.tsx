"use client";

import { useEffect, useState } from "react";
import Permission from "../Permission";
import { getDevelopers } from "@/services/user.service";
import { updateTask } from "@/services/task.service";

export default function AssignDeveloper({ task }: { task: any }) {
    const [devs, setDevs] = useState<any[]>([]);

    useEffect(() => {
        getDevelopers().then((res) => setDevs(res));
    }, []);

    const assign = async (devId: string) => {
        await updateTask(task._id, { assignedTo: devId });
        window.location.reload();
    };

    return (
        <Permission roles={["ADMIN", "MANAGER"]}>
            <select
                value={task.assignedTo?._id || ""}
                onChange={(e) => assign(e.target.value)}
                className="mt-2 w-full rounded border px-2 py-1 text-sm"
            >
                <option value="">Unassigned</option>
                {devs.map((dev) => (
                    <option key={dev._id} value={dev._id}>
                        {dev.name}
                    </option>
                ))}
            </select>
        </Permission>
    );
}
