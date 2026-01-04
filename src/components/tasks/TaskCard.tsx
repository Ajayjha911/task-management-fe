import AssignDeveloper from "./AssignDeveloper";
import TaskActions from "./TaskActions";
import TaskStatus from "./TaskStatus";

export default function TaskCard({ task }: { task: any }) {
    return (
        <div className="rounded border p-4 bg-white shadow">
            <div className="flex justify-between items-center">
                <h3 className="font-semibold">{task.title}</h3>
                <TaskStatus task={task} />
            </div>

            <p className="text-sm text-gray-600 mt-1">{task.description}</p>

            <TaskActions task={task} />
            {task.assignedTo && (
                <p className="text-xs text-gray-500 mt-1">
                    Assigned to: {task.assignedTo.name}
                </p>
            )}

            <AssignDeveloper task={task} />
        </div>
    );
}
