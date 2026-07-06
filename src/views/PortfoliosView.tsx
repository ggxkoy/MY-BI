import { BarChart3, FolderKanban, LineChart, Sparkles } from "lucide-react";

export function PortfoliosView() {
  return (
    <section className="surface full">
      <div className="surface-head">
        <div>
          <h2>Portfolios</h2>
          <p>Unified management, summary reports, and cross-project performance comparisons.</p>
        </div>
        <button className="primary-button">
          <Sparkles size={16} />
          Upgrade
        </button>
      </div>
      <div className="portfolio-grid">
        {["Unified project management", "Cross-project reports", "Creative factor comparison"].map((item, index) => (
          <div className="portfolio-tile" key={item}>
            {index === 0 ? <FolderKanban size={22} /> : index === 1 ? <LineChart size={22} /> : <BarChart3 size={22} />}
            <strong>{item}</strong>
            <span>Business plan feature</span>
          </div>
        ))}
      </div>
    </section>
  );
}
