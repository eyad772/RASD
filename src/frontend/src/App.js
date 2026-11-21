import React, { useEffect, useState } from "react";
export default function App() {
  const [apiStatus, setApiStatus] = useState("Checking");
  useEffect(() => {
    fetch("/api/health").then(r => { if (!r.ok) throw new Error("API unavailable"); return r.json(); })
      .then(d => setApiStatus(d.status === "ok" ? "Connected" : "Unavailable"))
      .catch(() => setApiStatus("Unavailable"));
  }, []);
  return <main className="page">
    <header className="topbar"><div className="mark">G</div><span>GEOAI PLATFORM</span><span className="environment">DEVELOPMENT ENVIRONMENT</span></header>
    <section className="hero"><p className="eyebrow">URBAN GROWTH & TELECOM INFRASTRUCTURE INTELLIGENCE</p>
      <h1>GeoAI Platform</h1><p className="intro">A shared foundation for turning satellite imagery and geospatial data into validated urban-growth and network-planning intelligence.</p>
      <div className="status-card"><span className={`status-dot ${apiStatus === "Connected" ? "online" : ""}`}/><div><strong>Backend API</strong><p>{apiStatus}</p></div><code>/api/health</code></div>
    </section>
    <section className="modules">
      <article><span>P1–P3</span><h2>GeoAI & Urban Change</h2><p>Imagery preparation, building and land-cover mapping, and urban-growth analysis.</p><small>Planned module</small></article>
      <article><span>P4–P5</span><h2>Telecom Planning</h2><p>Demand estimation, candidate-site assessment, coverage and capacity review.</p><small>Planned module</small></article>
      <article><span>P6</span><h2>Platform & Delivery</h2><p>Validated layers, APIs, map services, dashboards, and reproducible workflows.</p><small>Foundation stage</small></article>
    </section>
    <footer>Initial development scaffold · No GeoAI models or operational planning results are implemented yet.</footer>
  </main>;
}
