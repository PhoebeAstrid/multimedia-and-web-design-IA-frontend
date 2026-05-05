import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import { apiFetch } from "../utils/api";

const defaultStats = [
  { label: "Total market cap", value: "$2.23T", change: "↘ 0.85%", negative: true },
  { label: "Trade volume", value: "$117.49B", change: "↗ 22.84%", negative: false },
  { label: "Buy-sell ratio", value: "$0.76", change: "↘ 1.20%", negative: true },
  { label: "BTC dominance", value: "60.12%", change: "↗ 0.02%", negative: false },
];

const defaultAssets = [
  { name: "Bitcoin", symbol: "BTC", price: 67207.19, change: 0.71, mcap: "$1.3T", volume: "$29.0B", positive: true, color: "bg-[#f7931a]" },
  { name: "Ethereum", symbol: "ETH", price: 1960.12, change: 1.18, mcap: "$234.3B", volume: "$13.8B", positive: true, color: "bg-[#627eea]" },
  { name: "Tether", symbol: "USDT", price: 1.0, change: 0.0, mcap: "$184.0B", volume: "$57.3B", positive: true, color: "bg-[#26a17b]" },
  { name: "BNB", symbol: "BNB", price: 617.92, change: 0.96, mcap: "$83.9B", volume: "$1.2B", positive: true, color: "bg-[#f0b90b]" },
];

export default function Explore() {
  const [assets, setAssets] = useState(defaultAssets);
  const [gainers, setGainers] = useState([]);
  const [newListings, setNewListings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCrypto() {
      try {
        const [assetsRes, gainersRes, newRes] = await Promise.all([
          apiFetch("/crypto"),
          apiFetch("/crypto/gainers"),
          apiFetch("/crypto/new"),
        ]);

        if (!assetsRes.ok || !gainersRes.ok || !newRes.ok) {
          throw new Error("Unable to load crypto data.");
        }

        const [assetsData, gainersData, newData] = await Promise.all([
          assetsRes.json(),
          gainersRes.json(),
          newRes.json(),
        ]);

        if (assetsData.length) setAssets(assetsData);
        setGainers(gainersData);
        setNewListings(newData);
      } catch (err) {
        setError("Unable to fetch crypto market data. Showing sample data instead.");
      }
    }

    loadCrypto();
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      <Navbar />

      <main className="px-6 pb-20 pt-10 lg:px-8">
        <div className="mx-auto max-w-[1280px]">
          <section>
            <h1 className="text-[44px] font-semibold tracking-[-0.045em] text-[#0a0b0d] sm:text-[52px]">
              Explore crypto
            </h1>

            <div className="mt-8 flex w-fit items-center gap-4 rounded-[24px] border border-[#e5e7eb] bg-white px-5 py-4 shadow-sm">
              <div className="text-[18px] text-[#ef4444]">↘</div>
              <div>
                <p className="text-[15px] font-medium text-[#111827]">
                  Coinbase 50 Index is down
                </p>
                <p className="mt-1 text-[14px] text-[#6b7280]">0.34% (24hrs)</p>
              </div>
            </div>
          </section>

          {error ? (
            <div className="mt-6 rounded-3xl border border-[#fee2e2] bg-[#fff1f2] px-6 py-4 text-sm text-[#b91c1c]">
              {error}
            </div>
          ) : null}

          <section className="mt-14">
            <h2 className="text-[30px] font-semibold tracking-[-0.035em] text-[#0a0b0d]">
              Market stats
            </h2>

            <p className="mt-4 max-w-[980px] text-[16px] leading-7 text-[#5d6c83]">
              The overall crypto market is growing this week. As of today, the total crypto market capitalization is 2.23 trillion, representing a 0.46% increase from last week. The 24-hour crypto market trading volume has also seen a 0.85% decrease over the past day.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {defaultStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-[#e5e7eb] bg-white px-5 py-5 shadow-sm"
                >
                  <p className="text-[14px] font-medium text-[#6b7280]">{stat.label}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-[28px] font-semibold tracking-[-0.03em] text-[#111827]">
                      {stat.value}
                    </span>
                    <span className={`text-[14px] font-semibold ${stat.negative ? "text-[#ef4444]" : "text-[#10b981]"}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="text-[30px] font-semibold tracking-[-0.035em] text-[#0a0b0d]">
                  Crypto market prices
                </h2>
                <p className="mt-2 text-[15px] text-[#6b7280]">{assets.length} assets</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <SelectChip label="All assets" />
                <SelectChip label="1D" />
                <SelectChip label="USD" />
                <SelectChip label="10 rows" />
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-white shadow-sm">
              <div className="hidden grid-cols-[2.2fr_1.2fr_1fr_1fr_1fr_1fr_0.8fr] border-b border-[#eef0f3] px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6b7280] lg:grid">
                <span>Asset</span>
                <span>Market price</span>
                <span>Chart</span>
                <span>Change</span>
                <span>Mkt cap</span>
                <span>Volume</span>
                <span>Actions</span>
              </div>

              {assets.map((asset) => (
                <div
                  key={asset.symbol}
                  className="grid gap-4 border-b border-[#eef0f3] px-6 py-5 last:border-b-0 lg:grid-cols-[2.2fr_1.2fr_1fr_1fr_1fr_1fr_0.8fr] lg:items-center"
                >
                  <Link
                    to={`/asset/${asset.name.toLowerCase()}`}
                    className="flex items-center gap-4"
                  >
                    <div className={`flex h-11 w-11 items-center justify-center rounded-full text-[16px] font-bold text-white ${asset.color || "bg-[#1652f0]"}`}>
                      {asset.symbol?.[0] || "C"}
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold text-[#111827]">{asset.name}</p>
                      <p className="text-[13px] text-[#6b7280]">{asset.symbol}</p>
                    </div>
                  </Link>

                  <div className="text-[15px] font-medium text-[#111827]">
                    {formatPrice(asset.price)}
                  </div>

                  <div>
                    <MiniChart positive={getAssetChange(asset) >= 0} />
                  </div>

                  <div className={`text-[15px] font-semibold ${getAssetChange(asset) >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                    {getAssetChange(asset) >= 0 ? "↗" : "↘"} {Math.abs(getAssetChange(asset)).toFixed(2)}%
                  </div>

                  <div className="text-[15px] text-[#111827]">{asset.mcap || "-"}</div>
                  <div className="text-[15px] text-[#111827]">{asset.volume || "-"}</div>

                  <div>
                    <button className="rounded-full bg-[#1652f0] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1447d6]">
                      Trade
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[14px] text-[#6b7280]">
              <span>1-{assets.length} of {assets.length} assets</span>
              <div className="flex items-center gap-2">
                <PagePill active>1</PagePill>
                <PagePill>2</PagePill>
                <PagePill>3</PagePill>
                <span className="px-2">…</span>
                <PagePill>1,857</PagePill>
              </div>
            </div>
          </section>

          <section className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-[26px] font-semibold tracking-[-0.03em] text-[#111827]">
                  Top movers
                </h3>
                <span className="text-[14px] text-[#6b7280]">24hr change</span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {(gainers.length ? gainers : defaultAssets.slice(0, 4)).map((asset) => (
                  <div
                    key={asset.symbol}
                    className="rounded-[22px] border border-[#e5e7eb] bg-white px-4 py-4 shadow-sm"
                  >
                    <p className="text-[15px] font-semibold text-[#111827]">{asset.symbol}</p>
                    <p className={`mt-2 text-[14px] font-semibold ${asset.change24h >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                      {asset.change24h >= 0 ? "↗" : "↘"} {Math.abs(asset.change24h || asset.change).toFixed(2)}%
                    </p>
                    <p className="mt-2 text-[14px] text-[#6b7280]">{formatPrice(asset.price)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[26px] font-semibold tracking-[-0.03em] text-[#111827]">
                New on Coinbase
              </h3>

              <div className="mt-6 space-y-4">
                {(newListings.length ? newListings : defaultAssets.slice(0, 3)).map((asset) => (
                  <div
                    key={asset.symbol}
                    className="rounded-[22px] border border-[#e5e7eb] bg-white px-5 py-5 shadow-sm"
                  >
                    <p className="text-[15px] font-semibold text-[#111827]">{asset.symbol}</p>
                    <p className="mt-1 text-[15px] text-[#111827]">{asset.name}</p>
                    <p className="mt-1 text-[14px] text-[#6b7280]">Added {formatDate(asset.createdAt)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function SelectChip({ label }) {
  return (
    <button className="rounded-full border border-[#e5e7eb] bg-white px-4 py-2 text-[13px] font-semibold text-[#334155] transition hover:border-[#cbd5e1]">
      {label}
    </button>
  );
}

function PagePill({ active, children }) {
  return (
    <button className={`rounded-full px-3 py-1 text-[13px] font-semibold ${active ? "bg-[#1652f0] text-white" : "bg-white text-[#334155] border border-[#e2e8f0]"}`}>
      {children}
    </button>
  );
}

function MiniChart({ positive }) {
  return (
    <div className={`h-10 w-full rounded-full ${positive ? "bg-emerald-100" : "bg-rose-100"}`}>
      <div className={`h-full rounded-full ${positive ? "bg-emerald-500" : "bg-rose-500"}`} style={{ width: positive ? "80%" : "55%" }} />
    </div>
  );
}

function formatPrice(value) {
  if (value === undefined || value === null) return "-";
  const price = Number(value);
  return price.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
}

function formatDate(value) {
  if (!value) return "Today";
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
