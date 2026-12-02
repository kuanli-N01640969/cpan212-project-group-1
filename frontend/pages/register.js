import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const router = useRouter();

    async function handleSubmit(e) {

        e.preventDefault();
        setError("");

        try {

            const response = await fetch(
                "http://localhost:4000/api/auth/register",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || data.error || "Registration failed");
                return;
            }

            router.push("/");

        } catch (error) {

            setError("Unable to connect to the server.");

        }
    }

    return (
        <div className="register-container">

            <h1>Create an Account</h1>

            <form onSubmit={handleSubmit}>

                <label>Username</label>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Email</label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Register
                </button>

            </form>

            {error && <p className="error-message">{error}</p>}

            <p>
                Already have an account?{" "}
                <Link href="/">Sign In</Link>
            </p>

        </div>
    );
}