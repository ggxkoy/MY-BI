import {
  Calendar,
  CreditCard,
  Gauge,
  Globe2,
  Home,
  Layers3,
  PackagePlus,
  Settings,
  ShieldCheck,
  Tags,
  UploadCloud,
  Users,
} from "lucide-react";
import type { ModuleId } from "../types";

const navByModule = {
  repository: [
    { label: "Library", icon: Home },
    { label: "Imports", icon: UploadCloud },
    { label: "Tags", icon: Tags },
    { label: "Rules", icon: ShieldCheck },
    { label: "Packages", icon: PackagePlus },
  ],
  advertising: [
    { label: "Launchpad", icon: Home },
    { label: "Campaigns", icon: Globe2 },
    { label: "Audiences", icon: Users },
    { label: "Attribution", icon: Gauge },
    { label: "Calendar", icon: Calendar },
  ],
  company: [
    { label: "Personal Home", icon: Home },
    { label: "Teams", icon: Users },
    { label: "Workspace", icon: Layers3 },
    { label: "Billing", icon: CreditCard },
    { label: "Members", icon: Settings },
  ],
} satisfies Partial<Record<ModuleId, Array<{ label: string; icon: typeof Home }>>>;

export function ContextNav({ activeModule }: { activeModule: ModuleId }) {
  const items = navByModule[activeModule as keyof typeof navByModule] ?? navByModule.company;

  return (
    <nav className="nav-list">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <button className={`nav-item ${index === 0 ? "active" : ""}`} key={item.label}>
            <Icon size={17} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
