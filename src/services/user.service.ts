import { getToken } from "@/utils/auth";

const API_URL = "http://localhost:5000/api/users";

export const getDevelopers = async () => {
    const res = await fetch(`${API_URL}/developers`, {
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    });

    return res.json();
};
