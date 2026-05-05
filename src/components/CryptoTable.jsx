const coins = [
  { name: "Bitcoin", symbol: "BTC", price: "$67,575.53", change: "+1.11%" },
  { name: "Ethereum", symbol: "ETH", price: "$1,971.56", change: "+0.42%" },
  { name: "Tether", symbol: "USDT", price: "$1.00", change: "+0.01%" },
  { name: "BNB", symbol: "BNB", price: "$622.55", change: "+1.40%" },
];

export default function CryptoTable() {
  return (
    <section className="bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Explore crypto like Bitcoin, Ethereum, and more
        </h2>
        <p className="mt-3 text-slate-600">
          Track prices and explore market movement in a Coinbase-style layout.
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div className="grid grid-cols-4 border-b border-slate-200 px-6 py-4 text-sm font-semibold text-slate-500">
            <span>Asset</span>
            <span>Market</span>
            <span>Price</span>
            <span className="text-right">Change</span>
          </div>

          {coins.map((coin) => (
            <div
              key={coin.symbol}
              className="grid grid-cols-4 items-center border-b border-slate-100 px-6 py-5 last:border-b-0"
            >
              <div>
                <p className="font-semibold text-slate-900">{coin.name}</p>
                <p className="text-sm text-slate-500">{coin.symbol}</p>
              </div>
              <p className="text-slate-600">Spot market</p>
              <p className="font-medium text-slate-900">{coin.price}</p>
              <p className="text-right font-semibold text-emerald-600">{coin.change}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}