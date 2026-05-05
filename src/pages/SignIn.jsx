import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import { apiFetch } from "../utils/api";

export default function SignIn() {
  const [formState, setFormState] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed. Please check your credentials.");
        return;
      }

      navigate("/");
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Sign in to Coinbase"
      subtitle="Enter your account details to continue."
      primaryText="Continue"
      socialGoogleText="Sign in with Google"
      socialAppleText="Sign in with Apple"
      bottomText="Don't have an account?"
      bottomLinkText="Sign up"
      bottomLinkTo="/signup"
      onSubmit={handleSubmit}
      errorMessage={error}
      loading={loading}
    >
      <label className="mb-5 block text-sm font-medium text-[#111827]">
        Email
        <input
          value={formState.email}
          onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
          type="email"
          required
          className="mt-2 h-[56px] w-full rounded-[14px] border border-[#d1d5db] bg-white px-4 text-[16px] text-[#111827] outline-none transition focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
          placeholder="you@example.com"
        />
      </label>

      <label className="mb-5 block text-sm font-medium text-[#111827]">
        Password
        <input
          value={formState.password}
          onChange={(e) => setFormState((prev) => ({ ...prev, password: e.target.value }))}
          type="password"
          required
          className="mt-2 h-[56px] w-full rounded-[14px] border border-[#d1d5db] bg-white px-4 text-[16px] text-[#111827] outline-none transition focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
          placeholder="Enter your password"
        />
      </label>
    </AuthShell>
  );
}
