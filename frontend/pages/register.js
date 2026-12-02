import { useState } from "react";
import { useRouter } from "next/router";
import { registerUser } from "../services/authApi";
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

            await registerUser({
                name,
                email,
                password
            });

            router.push("/");

        } catch (error) {

            setError(error.message);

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