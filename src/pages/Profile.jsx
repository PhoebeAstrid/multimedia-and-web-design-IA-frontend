import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import { apiFetch } from "../utils/api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    symbol: "",
    price: "",
    image: "",
    change24h: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await apiFetch("/user/profile");

        if (response.status === 401) {
          navigate("/signin");
          return;
        }

        if (!response.ok) {
          const data = await response.json();
          setError(data.message || "Unable to load profile.");
          return;
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError("Unable to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await apiFetch("/crypto", {
        method: "POST",
        body: JSON.stringify({
          name: formState.name,
          symbol: formState.symbol,
          price: Number(formState.price),
          image: formState.image,
          change24h: Number(formState.change24h),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to add new cryptocurrency.");
        return;
      }

      setMessage("Cryptocurrency added successfully.");
      setFormState({ name: "", symbol: "", price: "", image: "", change24h: "" });
    } catch (err) {
      setError("Unable to add new cryptocurrency. Please try again.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f8fa]">
        <Navbar />
        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-16">
          <p className="text-lg font-medium text-slate-700">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      <Navbar />
      <main className="px-6 py-10 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <section className="rounded-[32px] border border-[#e5e7eb] bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-semibold text-slate-900">Profile</h1>
            {error && <p className="mt-4 rounded-2xl bg-[#fee2e2] px-4 py-3 text-sm text-[#b91c1c]">{error}</p>}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Name</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{user?.name}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Email</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{user?.email}</p>
              </div>
            </div>
          </section>

          <section className="rounded-[32px] border border-[#e5e7eb] bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Add a new cryptocurrency</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Submit a new tradable asset to the platform using the backend API.
                </p>
              </div>
            </div>

            {message && <p className="mt-6 rounded-2xl bg-emerald-100 px-4 py-3 text-sm text-emerald-800">{message}</p>}

            <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Name</span>
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                  required
                  placeholder="Bitcoin"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Symbol</span>
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
                  value={formState.symbol}
                  onChange={(e) => setFormState((prev) => ({ ...prev, symbol: e.target.value }))}
                  required
                  placeholder="BTC"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Price</span>
                <input
                  type="number"
                  step="0.01"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
                  value={formState.price}
                  onChange={(e) => setFormState((prev) => ({ ...prev, price: e.target.value }))}
                  required
                  placeholder="67000"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">24h Change (%)</span>
                <input
                  type="number"
                  step="0.01"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
                  value={formState.change24h}
                  onChange={(e) => setFormState((prev) => ({ ...prev, change24h: e.target.value }))}
                  required
                  placeholder="2.5"
                />
              </label>

              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Image URL</span>
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#1652f0] focus:ring-2 focus:ring-[#1652f0]/15"
                  value={formState.image}
                  onChange={(e) => setFormState((prev) => ({ ...prev, image: e.target.value }))}
                  placeholder="https://example.com/coin.png"
                />
              </label>

              <div className="sm:col-span-2">
                <button className="w-full rounded-full bg-[#1652f0] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1447d6]">
                  Add cryptocurrency
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
