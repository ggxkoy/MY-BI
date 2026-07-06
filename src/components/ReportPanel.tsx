import { Gauge, Target } from "lucide-react";
import { getAttribution } from "../api";
import { useLoad } from "../api/useLoad";
import { mockReports } from "../data/mock";

export function ReportPanel() {
  const { data: reports, reload } = useLoad(getAttribution, mockReports);

  return (
    <section className="surface full">
      <div className="surface-head compact">
        <h2>Attribution signals</h2>
        <button className="secondary-button" onClick={() => void reload()}>
          <Gauge size={16} />
          Refresh
        </button>
      </div>
      <div className="report-grid">
        {reports.map((report) => (
          <div className="report-row" key={report.id}>
            <Target size={17} />
            <strong>{report.factor}</strong>
            <span>{report.lift}</span>
            <small>{report.confidence}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
