import { Bot, BrainCircuit, Database, Globe2, PlayCircle, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { getAgents, getChannels, launchAgents } from "../api";
import { useLoad } from "../api/useLoad";
import { ReportPanel } from "../components/ReportPanel";
import { mockAgentSteps, mockChannels } from "../data/mock";

const agentIcons = {
  data: Database,
  creative: BrainCircuit,
  execution: Bot,
  risk: ShieldCheck,
} as const;

export function AdvertisingView() {
  const { data: agents } = useLoad(getAgents, mockAgentSteps);
  const { data: channels } = useLoad(getChannels, mockChannels);
  const [launched, setLaunched] = useState(false);

  async function handleLaunch() {
    // The server records the run; if it is offline the UI still simulates one.
    try {
      await launchAgents();
    } catch {
      // API unreachable — local simulation only.
    }
    setLaunched(true);
  }

  return (
    <div className="page-grid">
      <section className="surface wide">
        <div className="surface-head">
          <div>
            <h2>Agent launchpad</h2>
            <p>Media plans, audience packs, creative recommendations, and safety checks before publishing campaigns.</p>
          </div>
          <button className="primary-button" onClick={() => void handleLaunch()}>
            <PlayCircle size={16} />
            Launch agent
          </button>
        </div>
        <div className="terminal-panel">
          <span>mybi ads launch --auto</span>
          <p>✓ [Data Agent] matched 3 high-value audience packs</p>
          <p>✓ [Creative Agent] selected 4 winner assets and generated 8 hook variants</p>
          <p>✓ [Execution Agent] prepared 1 campaign × 4 ad sets in ABO mode</p>
          <p>{launched ? "✓" : "⠴"} [Risk Agent] sandbox, policy, and pacing checks {launched ? "passed" : "running"}</p>
        </div>
      </section>

      <section className="surface">
        <div className="surface-head compact">
          <h2>Automation agents</h2>
          <span className="status-pill reviewing">{agents.length} active</span>
        </div>
        <div className="agent-list">
          {agents.map((step) => {
            const Icon = agentIcons[step.icon] ?? Bot;
            return (
              <div className="agent-row" key={step.id}>
                <Icon size={18} />
                <div>
                  <strong>{step.name}</strong>
                  <span>{step.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="surface">
        <div className="surface-head compact">
          <h2>Channel matrix</h2>
          <button className="text-button">Calendar</button>
        </div>
        <div className="channel-grid">
          {channels.map((channel) => (
            <div className="channel-row" key={channel.id}>
              <Globe2 size={17} />
              <strong>{channel.name}</strong>
              <span>{channel.spend}</span>
              <b>{channel.roas} ROAS</b>
              <small>{channel.status}</small>
            </div>
          ))}
        </div>
      </section>

      <ReportPanel />
    </div>
  );
}
