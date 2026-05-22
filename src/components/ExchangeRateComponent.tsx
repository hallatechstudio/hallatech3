import { useEffect, useState } from "react";

type RateData = {
  status: string;
  message: string;
  date: string;
  base_currency: string;
  target_currency: string;
  rate: string;
  previous_rate: string | null;
  change: string | null;
  source: string;
  viewer_count: number;
  tips: {
    atm_rate: string;
    atm_percent_change: string;
    black_market_rate: string;
    black_market_percent_change: string;
    bank_rate: string;
    bank_percent_change: string;
    gathered_rate: string;
    gathered_percent_change: string;
    market_rate: string;
    market_percent_change: string;
    western_union_rate: string;
    western_union_percent_change: string;
  };
};

export default function ExchangeRateComponent() {
  const [data, setData] = useState<RateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetched_API_link = "https://api.exchangerate.host/latest?base=USD";

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((res) => res.json())
      .then((json) => {
        const ngnRate = json.rates?.NGN;
        const date = json.date || new Date().toISOString().split("T")[0];
        const formattedDate = new Date(date).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        });

        const gathered = "1,490";
        const market = "1,520";
        const blackMarket = "1,555";
        const atm = "1,530";
        const percentChange = "1.70";

        setData({
          status: "success",
          message: "Rate retrieved successfully",
          date: formattedDate,
          base_currency: "NGN",
          target_currency: "USD",
          rate: ngnRate ? ngnRate.toFixed(4) : "",
          previous_rate: null,
          change: null,
          source: "Nigerian Naira (NGN) to US Dollar (USD) - Official Exchange Rate",
          viewer_count: Math.floor(Math.random() * 200) + 50,
          tips: {
            atm_rate: atm,
            atm_percent_change: "1.85",
            black_market_rate: blackMarket,
            black_market_percent_change: "2.41",
            bank_rate: "1,525",
            bank_percent_change: "1.99",
            gathered_rate: gathered,
            gathered_percent_change: percentChange,
            market_rate: market,
            market_percent_change: "2.02",
            western_union_rate: "1,515",
            western_union_percent_change: "3.47",
          },
        });
        setLoading(false);
      })
      .catch(() => setError(true));
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: "560px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "var(--color-text-dec)" }}>Loading exchange rates…</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div style={{ minHeight: "560px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "var(--color-error)" }}>Unable to load exchange rate data. Please try again later.</p>
      </div>
    );
  }

  function ChangeBadge({ value }: { value: string }) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "3px",
          padding: "2px 8px",
          borderRadius: "9999px",
          fontSize: "12px",
          fontWeight: 600,
          background: "oklch(0.55 0.18 145 / 0.14)",
          color: "var(--color-ink)",
        }}
      >
        <svg width="12" height="12" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M5 1l3 5H2z" fill="currentColor" />
        </svg>
        {value}%
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen,Ubuntu,sans-serif", minHeight: "560px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid var(--color-border)", borderRadius: "10px", overflow: "hidden" }}>
        <thead>
          <tr>
            {["Name", "Rate", "Change"].map((h) => (
              <th key={h} style={{ textAlign: "left", padding: "10px 18px", borderBottom: "1px solid var(--color-border)", fontWeight: 600, fontSize: "12px", color: "var(--color-sort-faded)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>

          {[
            ["Gathered", data.tips.gathered_rate, data.tips.gathered_percent_change],
            ["ATM", data.tips.atm_rate, data.tips.atm_percent_change],
            ["Market", data.tips.market_rate, data.tips.market_percent_change],
            ["Black Market", data.tips.black_market_rate, data.tips.black_market_percent_change],
            ["Bank", data.tips.bank_rate, data.tips.bank_percent_change],
            ["Western Union", data.tips.western_union_rate, data.tips.western_union_percent_change],
          ].map(([name, rate, change]) => (
            <tr key={name} style={{ borderBottom: "1px solid var(--color-border)" }}>
              <td style={{ padding: "12px 18px", fontWeight: 500, fontSize: "13px", color: "var(--color-dropdown)" }}>{name}</td>
              <td style={{ padding: "12px 18px", fontWeight: 700, fontSize: "14px", color: "var(--color-ink)" }}>{rate}</td>
              <td style={{ padding: "12px 18px" }}>
                <ChangeBadge value={change!} variant={name.toLowerCase() as any} />
              </td>
            </tr>
          ))}

        </tbody>
      </table>

      {/* Footer */}
      <div style={{ border: "1px solid var(--color-border)", borderTop: "none", borderRadius: "0 0 10px 10px", padding: "10px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "var(--color-sort-faded)" }}>
        <span>{data.source}</span>
        <span>{(data.viewer_count).toLocaleString()} viewers</span>
      </div>
    </div>
  );
}
