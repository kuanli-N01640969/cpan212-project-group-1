import { createContext, useContext, useState, useEffect } from "react";

import {
    loginUser,
    logoutUser,
    getCurrentUser
} from "../services/authApi";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check user authentication and if user has a valid auth cookie. 
    useEffect(() => {

        async function checkAuth() {

            try {

                const data = await getCurrentUser();
                setUser(data.user);

            } catch (error) {

                setUser(null);

            } finally {

                setLoading(false);

            }
        }

        checkAuth();

    }, []);

    // Login function
    async function login(email, password) {

        const data = await loginUser({
            email,
            password
        });

        setUser(data.user);

    }
    // Logout function
    async function logout() {

        await logoutUser();
        setUser(null);

    }
    // Provide authentication information
    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {

    return useContext(AuthContext);

}