import { PackagePlus, Sparkles, Star, Tags, UploadCloud } from "lucide-react";
import { getAssets } from "../api";
import { useLoad } from "../api/useLoad";
import { mockAssets } from "../data/mock";

export function RepositoryView({ embedded = false }: { embedded?: boolean }) {
  const { data: assets } = useLoad(getAssets, mockAssets);

  return (
    <div className={embedded ? "embedded-view" : "page-grid"}>
      <section className="surface wide">
        <div className="surface-head">
          <div>
            <h2>Repository</h2>
            <p>Collect inspiration, tag materials, rate winners, batch process files, and export reusable asset packages.</p>
          </div>
          <div className="header-actions">
            <button className="secondary-button">
              <PackagePlus size={16} />
              Import .cbipack
            </button>
            <button className="primary-button">
              <UploadCloud size={16} />
              Upload assets
            </button>
          </div>
        </div>
        <div className="repo-actions">
          <div>
            <Tags size={18} />
            <strong>Smart tagging</strong>
            <span>Genre, character, shot, channel, hook, and performance tags.</span>
          </div>
          <div>
            <Star size={18} />
            <strong>Star rating</strong>
            <span>Keep reusable winners visible for derivation and reports.</span>
          </div>
          <div>
            <Sparkles size={18} />
            <strong>Batch AI</strong>
            <span>Analyze shots, split scripts, and generate creative variants.</span>
          </div>
        </div>
      </section>
      <section className="asset-grid wide">
        {assets.map((asset) => (
          <div className="asset-card" key={asset.id}>
            <div className={`asset-thumb ${asset.color}`}>
              <span>{asset.format}</span>
            </div>
            <div>
              <strong>{asset.title}</strong>
              <span>{asset.tag}</span>
            </div>
            <small>
              <Star size={13} fill="currentColor" />
              {asset.score}
            </small>
          </div>
        ))}
        {assets.length === 0 ? <div className="empty-state">No assets yet. Upload or import a package to get started.</div> : null}
      </section>
    </div>
  );
}
