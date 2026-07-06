import { Router } from "express";
import type { Asset, AssetPackage } from "../../../shared/types.js";
import type { Store } from "../store.js";

export function assetsRouter(store: Store): Router {
  const router = Router();

  // GET /api/assets?tag=Hook&q=dragon&starred=true
  router.get("/", (req, res) => {
    let assets = store.db.assets;
    const { tag, q, starred } = req.query;
    if (typeof tag === "string") assets = assets.filter((a) => a.tag === tag);
    if (starred === "true") assets = assets.filter((a) => a.starred);
    if (typeof q === "string") {
      const query = q.toLowerCase();
      assets = assets.filter((a) => a.title.toLowerCase().includes(query));
    }
    res.json(assets);
  });

  router.post("/", (req, res) => {
    const body = req.body as Partial<Asset>;
    if (!body.title || typeof body.title !== "string") {
      res.status(400).json({ error: "title is required" });
      return;
    }
    const asset: Asset = {
      id: store.nextId(store.db.assets),
      title: body.title,
      tag: body.tag ?? "Untagged",
      score: typeof body.score === "number" ? body.score : 0,
      format: body.format ?? "",
      color: body.color ?? "ink",
      fileUrl: body.fileUrl ?? null,
      starred: body.starred ?? false,
      createdAt: new Date().toISOString(),
    };
    store.db.assets.push(asset);
    store.persist();
    res.status(201).json(asset);
  });

  router.patch("/:id", (req, res) => {
    const asset = store.db.assets.find((a) => a.id === Number(req.params.id));
    if (!asset) {
      res.status(404).json({ error: "Asset not found" });
      return;
    }
    const patch = req.body as Partial<Asset>;
    delete patch.id;
    Object.assign(asset, patch);
    store.persist();
    res.json(asset);
  });

  router.delete("/:id", (req, res) => {
    const index = store.db.assets.findIndex((a) => a.id === Number(req.params.id));
    if (index === -1) {
      res.status(404).json({ error: "Asset not found" });
      return;
    }
    store.db.assets.splice(index, 1);
    store.persist();
    res.json({ ok: true });
  });

  // .cbipack import/export (JSON manifest for now; binary media comes with
  // the file-storage integration).
  router.post("/import", (req, res) => {
    const pack = req.body as AssetPackage;
    if (!Array.isArray(pack.assets)) {
      res.status(400).json({ error: "Invalid package: assets[] missing" });
      return;
    }
    let imported = 0;
    for (const incoming of pack.assets) {
      if (!incoming.title) continue;
      store.db.assets.push({
        ...incoming,
        id: store.nextId(store.db.assets),
        createdAt: incoming.createdAt ?? new Date().toISOString(),
      });
      imported += 1;
    }
    store.persist();
    res.json({ imported });
  });

  router.get("/export", (_req, res) => {
    const pack: AssetPackage = {
      version: 1,
      exportedAt: new Date().toISOString(),
      assets: store.db.assets,
    };
    res.json(pack);
  });

  return router;
}
