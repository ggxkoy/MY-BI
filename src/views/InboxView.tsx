import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import type { InboxItemType } from "../../shared/types";
import { getInbox, markInboxRead } from "../api";
import { useLoad } from "../api/useLoad";
import { mockInboxItems } from "../data/mock";

const inboxTabs: Array<"All" | InboxItemType> = [
  "All",
  "Activity update",
  "Invitation",
  "Request",
  "@mention",
  "Collaboration",
];

export function InboxView() {
  const { data: items, reload } = useLoad(getInbox, mockInboxItems);
  const [tab, setTab] = useState<(typeof inboxTabs)[number]>("All");

  const visible = tab === "All" ? items : items.filter((item) => item.type === tab);

  async function handleMarkAllRead() {
    try {
      await markInboxRead();
      await reload();
    } catch {
      // API unreachable — nothing to persist.
    }
  }

  return (
    <section className="surface full">
      <div className="surface-head">
        <div>
          <h2>Inbox</h2>
          <p>Activity updates, invitations, requests, mentions, and collaboration notices.</p>
        </div>
        <button className="secondary-button" onClick={() => void handleMarkAllRead()}>
          <CheckCircle2 size={16} />
          Mark all as read
        </button>
      </div>
      <div className="inbox-tabs">
        {inboxTabs.map((item) => (
          <button className={tab === item ? "active" : ""} key={item} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="list-stack">
        {visible.map((item) => (
          <div className="list-row inbox-row" key={item.id}>
            <div className="avatar">{item.from.slice(0, 1)}</div>
            <div>
              <strong>{item.from}</strong>
              <span>{item.type} · {item.text}</span>
            </div>
            <small>{item.time}</small>
          </div>
        ))}
        {visible.length === 0 ? <div className="empty-state">No notifications in this category.</div> : null}
      </div>
    </section>
  );
}
