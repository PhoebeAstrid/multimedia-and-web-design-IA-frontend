import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import { apiFetch } from "../utils/api";

export default function SignUp() {
  const [formState, setFormState] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed. Please try again.");
        return;
      }

      navigate("/signin");
    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Access all that Coinbase has to offer with a single account."
      primaryText="Continue"
      socialGoogleText="Sign up with Google"
      socialAppleText="Sign up with Apple"
      bottomText="Already have an account?"
      bottomLinkText="Sign in"
      bottomLinkTo="/signin"
      onSubmit={handleSubmit}
      errorMessage={error}
      loading={loading}
    >
      <label className="mb-5 block text-sm font-medium text-[#111827]">
        Name
        <input
          value={formState.name}
          onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
          type="text"
          required
          className="mt-2 h-[56px] w-full rounded-[14px] border border-[#d1d5db] bg-white px-4 text-[16px] text-[#111827] outline-none transition focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
          placeholder="Your name"
        />
      </label>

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
          placeholder="Create a password"
        />
      </label>
    </AuthShell>
  );
}
