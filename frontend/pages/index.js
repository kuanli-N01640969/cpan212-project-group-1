
import { useState } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../context/AuthContext";
import Link from "next/link";

//sign in home page

export default function SignIn() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const router = useRouter();

  async function handleSubmit(event) {

    event.preventDefault();
    setError("");

    try {

      await login(email, password);  // check user authentication before redirect to dailylogs
      router.push("/dailylogs");

    } catch (error) {

      setError(error.message);

    }
  }

  return (
    <div className="signInPage">
      <div className="signInBox">
        <h1>Sign In</h1>

        <form onSubmit={handleSubmit} className="signInForm">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit">Sign In</button>
        </form>
        <p>
            Don't have an account?{" "}
            <Link href="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
