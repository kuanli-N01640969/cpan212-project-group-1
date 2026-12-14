import Link from "next/link";
import { useRouter } from "next/router";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";

export default function Navbar() {

  const { user, loading, logout } = useAuth();  //Access auth info from auth context
  const router = useRouter();

  // Restore saved preference on load
  useEffect(() => {
    const saved = localStorage.getItem("darkMode") === "true";
    document.body.classList.toggle("dark-mode", saved);
  }, []);

  function toggleDarkMode() {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", String(isDark));
  }

  //logout function
  async function handleLogout() {  

    try {

      await logout(); //contact backend to end auth user session
      router.push("/"); //redirect to sign-in after logout

    } catch (error) {

      alert(error.message);

    }
  }
  
  // includes header displaying when a user is signed in
  return (
    <nav className="navbar">

      <h1>Calorie Tracker</h1>

      <div className="navLinks">

        {!loading && ( 
            user ? (
              <>
                <span>Signed in as {user.name || user.email}</span> 

                <button
                  className="logoutButton"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <span>Not signed in</span>
                <Link href="/">Sign In</Link>
              </>
            )
          )}
          
          <Link href="/dailylogs">Daily Logs</Link>
          <Link href="/nutritioninfo">Nutritional Information</Link>
          <Link href="/about">About Us</Link>

          <button
            type="button"
            className="logoutButton"
            onClick={toggleDarkMode}
          >
            Toggle Theme
          </button>
      </div>

    </nav>

  );

}

