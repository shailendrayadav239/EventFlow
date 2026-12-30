import { Navigate } from "react-router-dom";

// temporary page, just to prove login works
export default function Home() {
  const user = JSON.parse(
    localStorage.getItem("user") || sessionStorage.getItem("user") || "null",
  );

  // nobody logged in? send them straight to login, no extra click
  // "replace" stops the Back button from bouncing them here again
  if (!user) return <Navigate to="/login" replace />;

  function logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
  }

  return (
    <div className="p-10">
      <h1 className="mb-4 text-2xl font-semibold">
        Welcome {user.name} ({user.role})
      </h1>
      <button onClick={logout} className="underline">
        Log out
      </button>
    </div>
  );
}
