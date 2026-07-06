import { Globe2 } from "lucide-react";
import { getChannels } from "../api";
import { useLoad } from "../api/useLoad";
import { mockChannels } from "../data/mock";

export function DistributePanel() {
  const { data: channels } = useLoad(getChannels, mockChannels);

  return (
    <section className="surface full flush">
      <div className="surface-head">
        <div>
          <h2>Distribution calendar</h2>
          <p>Schedule approved materials to multiple channels and track publishing state.</p>
        </div>
        <button className="primary-button">
          <Globe2 size={16} />
          Add platform
        </button>
      </div>
      <div className="channel-grid horizontal">
        {channels.map((channel) => (
          <div className="channel-row" key={channel.id}>
            <Globe2 size={17} />
            <strong>{channel.name}</strong>
            <span>{channel.status}</span>
            <b>{channel.roas}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
