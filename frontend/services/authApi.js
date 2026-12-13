// Same-origin path: next.config.mjs forwards /api/* to the Express API.
const API_URL = "/api/auth";

async function authRequest(endpoint, method = "GET", body) { //auth request to handle all api req from backend

    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: body ? JSON.stringify(body) : undefined
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.message || data.error || "Request failed"
        );
    }

    return data;
}

export function registerUser(userData) {

    return authRequest("/register", "POST", userData);

}

export function loginUser(userData) {

    return authRequest("/login", "POST", userData);

}

export function logoutUser() {

    return authRequest("/logout", "POST");

}

export function getCurrentUser() {

    return authRequest("/me");

}