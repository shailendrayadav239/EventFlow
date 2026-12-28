import { Link } from "react-router-dom";

// temporary page, just to prove login works
export default function Home() {
  const user = JSON.parse(
    localStorage.getItem("user") || sessionStorage.getItem("user") || "null",
  );

  function logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
  }

  return (
    <div className="p-10">
      {user ? (
        <>
          <h1 className="mb-4 text-2xl font-semibold">
            Welcome {user.name} ({user.role})
          </h1>
          <button onClick={logout} className="underline">
            Log out
          </button>
        </>
      ) : (
        <Link to="/login" className="underline">
          Please log in
        </Link>
      )}
    </div>
  );
}
