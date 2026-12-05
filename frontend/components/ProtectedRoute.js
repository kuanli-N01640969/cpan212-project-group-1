import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {

    const { user, loading } = useAuth(); //retrieve auth status form authContext
    const router = useRouter();

    useEffect(() => {

        if (!loading && !user) {

            router.replace("/"); //redirect unauth user home

        }

    }, [user, loading, router]);

    if (loading) { //check auth on refresh

        return <p>Loading...</p>;

    }

    if (!user) { // content not loaded

        return null; 

    }

    return children;
}