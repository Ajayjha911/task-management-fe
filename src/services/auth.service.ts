// const API_URL = "http://localhost:5000/api/auth";

// export const registerUser = async (data: {
//     name: string;
//     email: string;
//     password: string;
// }) => {
//     const res = await fetch(`${API_URL}/register`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//     });

//     return res.json();
// };

// export const loginUser = async (data: {
//     email: string;
//     password: string;
// }) => {
//     const res = await fetch(`${API_URL}/login`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//     });

//     return res.json();
// };

// export const getMe = async (token: string) => {
//     const res = await fetch(`${API_URL}/me`, {
//         headers: {
//             Authorization: `Bearer ${token}`,
//         },
//     });

//     return res.json();
// };


// src/services/auth.service.ts
import { setToken, getToken, removeToken } from "@/utils/auth";

const API_URL = "http://localhost:5000/api/auth";

export const registerUser = async (data: {
    name: string;
    email: string;
    password: string;
}) => {
    const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    return res.json();
};

export const loginUser = async (data: {
    email: string;
    password: string;
}) => {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    const result = await res.json();

    // ✅ token save here
    if (result?.data.token) {
        setToken(result.data.token);
        document.cookie = `token=${result.data.token}; path=/`;

    }

    return result;
};

export const getMe = async () => {
    const token = getToken();
    if (!token) return null;

    const res = await fetch(`${API_URL}/me`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return res.json();
};

export const logoutUser = () => {
    removeToken();
    document.cookie = "token=; Max-Age=0; path=/";

};
