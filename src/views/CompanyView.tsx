import { Users } from "lucide-react";
import type { WorkspaceSettings } from "../../shared/types";
import { getMembers, getSettings, updateSettings } from "../api";
import { useLoad } from "../api/useLoad";
import { mockMembers, mockSettings } from "../data/mock";

const settingLabels: Array<{ key: keyof WorkspaceSettings; label: string }> = [
  { key: "customRules", label: "Custom rules" },
  { key: "reviewWorkflow", label: "Review workflow" },
  { key: "exportPackages", label: "Export packages" },
  { key: "brandSafety", label: "Brand safety" },
];

export function CompanyView() {
  const { data: members } = useLoad(getMembers, mockMembers);
  const { data: settings, setData: setSettings } = useLoad(getSettings, mockSettings);

  async function toggleSetting(key: keyof WorkspaceSettings) {
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    try {
      await updateSettings({ [key]: next[key] });
    } catch {
      // API unreachable — the toggle stays local for this session.
    }
  }

  return (
    <div className="page-grid">
      <section className="surface wide">
        <div className="surface-head">
          <div>
            <h2>Company workspace</h2>
            <p>Members, teams, roles, billing, and workspace-level configuration.</p>
          </div>
          <button className="primary-button">
            <Users size={16} />
            Invite
          </button>
        </div>
        <div className="team-table">
          {members.map((member) => (
            <div className="team-row" key={member.id}>
              <div className="avatar">{member.name[0]}</div>
              <span>{member.name} · {member.role} · {member.email}</span>
              <button className="toolbar-button">Manage</button>
            </div>
          ))}
        </div>
      </section>
      <section className="surface">
        <h2>Workspace controls</h2>
        <div className="settings-list">
          {settingLabels.map(({ key, label }) => (
            <label key={key}>
              <span>{label}</span>
              <input type="checkbox" checked={settings[key]} onChange={() => void toggleSetting(key)} />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
