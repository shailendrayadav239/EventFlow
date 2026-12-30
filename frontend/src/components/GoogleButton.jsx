import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { googleLogin } from "../api/auth";

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function GoogleButton({
  role,
  organizationName,
  remember,
  onError,
}) {
  const navigate = useNavigate();
  if (!clientId) return null; // hides the button until the ID is set up

  async function success({ credential }) {
    try {
      const { data } = await googleLogin({
        credential,
        role,
        organizationName,
      });
      localStorage.clear();
      sessionStorage.clear();
      const store = remember ? localStorage : sessionStorage;
      store.setItem("token", data.token);
      store.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      onError(err.response?.data?.message || "Google sign-in failed");
    }
  }

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <p className="my-2 text-center text-xs font-normal text-slate-500">or</p>
      <div className="flex justify-center">
        <GoogleLogin
          onSuccess={success}
          onError={() => onError("Google sign-in failed")}
          text="continue_with"
          size="medium" // the smaller size never shows anyone's name or email
          width="320"
        />
      </div>
    </GoogleOAuthProvider>
  );
}
