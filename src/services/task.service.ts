import { getToken } from "@/utils/auth";

const API_URL = "http://localhost:5000/api/tasks";

const authHeader = () => ({
    Authorization: `Bearer ${getToken()}`,
});

export const getTasks = async () => {
    const res = await fetch(API_URL, {
        headers: authHeader(),
    });
    return res.json();
};

export const createTask = async (data: any) => {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...authHeader(),
        },
        body: JSON.stringify(data),
    });
    return res.json();
};

export const updateTaskStatus = async (id: string, status: string) => {
    const res = await fetch(`${API_URL}/${id}/status`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            ...authHeader(),
        },
        body: JSON.stringify({ status }),
    });
    return res.json();
};

export const deleteTask = async (id: string) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: authHeader(),
    });
    return res.json();
};

export const updateTask = async (id: string, data: any) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            ...authHeader(),
        },
        body: JSON.stringify(data),
    });

    return res.json();
};

