"use client";
import { useState } from "react";
import s from "./diamondCalculator.module.css";

// ECB reference rates per EUR, 3 December 2026.
const perEuro = { USD: 1.0827, EUR: 1, GBP: 0.834 };
const sampleUsdPerDiamond = 0.005;

export default function DiamondCalculator() {
  const [diamonds, setDiamonds] = useState("10000");
  const [currency, setCurrency] = useState("USD");
  const [estimate, setEstimate] = useState({ count: 10000, unit: "USD" });
  const [error, setError] = useState("");

  function calculate(event) {
    event.preventDefault();
    const value = diamonds.trim();
    const count = Number(value.replaceAll(",", ""));
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(value) || !Number.isSafeInteger(count)) {
      setError("Enter a whole number of diamonds, such as 10,000.");
      return;
    }
    setError("");
    setEstimate({ count, unit: currency });
  }

  return <section id="calculator" className={s.section} aria-labelledby="calc-title">
    <div className={s.intro}><h2 id="calc-title">Diamond earnings calculator</h2>
      <p>Estimate the value of gift diamonds from a LIVE and see how many PlayLive points they use in a paid game.</p>
      <small>This estimate uses an illustrative rate of $0.005 per diamond. Actual TikTok rewards can vary.</small>
    </div>
    <form className={s.panel} onSubmit={calculate}>
      <label htmlFor="diamond-count">Number of diamonds</label>
      <input id="diamond-count" inputMode="numeric" value={diamonds} aria-invalid={Boolean(error)} aria-describedby={error ? "calc-error" : undefined}
        onChange={event => { setDiamonds(event.target.value); setError(""); setEstimate(null); }}/>
      {error && <span id="calc-error" role="alert">{error}</span>}
      <label htmlFor="diamond-currency">Output currency</label>
      <select id="diamond-currency" value={currency} onChange={event => { setCurrency(event.target.value); setEstimate(null); }}>
        <option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option>
      </select>
      <button type="submit">Calculate earnings</button>
      <div className={s.result} aria-live="polite" aria-atomic="true">
        <span>Estimated earnings</span>
        {estimate ? <><strong>{new Intl.NumberFormat("en-US", { style: "currency", currency: estimate.unit }).format(estimate.count * sampleUsdPerDiamond * (perEuro[estimate.unit] / perEuro.USD))}</strong>
          <small>{estimate.count.toLocaleString("en-US")} PlayLive points used in a paid game</small></> : <strong aria-label="Awaiting calculation">—</strong>}
      </div>
      {currency !== "USD" && <small>Currency conversion uses <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html">ECB reference rates</a> from 3 Dec 2026.</small>}
    </form>
  </section>;
}