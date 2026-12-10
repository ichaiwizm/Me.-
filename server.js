import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import chatHandler from "./portfolio/api/chat.js";
import generateHandler from "./portfolio/api/generate.js";
import {
  getCompany,
  listCompanySlugs,
  renderCompany,
  renderHire,
  resolveCvPath,
  logHit,
} from "./for/render.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 80;

app.use(express.json());

// Vercel-style req/res adapter
function adapt(handler) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (e) {
      console.error(e);
      if (!res.headersSent) res.status(500).json({ error: "Internal error" });
    }
  };
}

app.post("/api/chat", adapt(chatHandler));
app.post("/api/generate", adapt(generateHandler));

// --- Per-company landing pages + /hire -------------------------------------
// Registered before the static middleware and the SPA catch-all.

function sendCv(res, slug) {
  const file = resolveCvPath(slug);
  if (!file) return res.status(404).type("text/plain").send("CV not available");
  res.type("application/pdf");
  res.setHeader(
    "Content-Disposition",
    `inline; filename="Ichai_Wizman_CV.pdf"`
  );
  res.setHeader("Cache-Control", "no-cache");
  res.sendFile(file);
}

app.get("/for/:slug/cv.pdf", (req, res) => {
  const c = getCompany(req.params.slug);
  if (!c) return res.status(404).type("text/plain").send("Not found");
  logHit(req, `cv:${c.slug}`);
  sendCv(res, c.slug);
});

app.get("/for/:slug", (req, res) => {
  const c = getCompany(req.params.slug);
  if (!c) {
    return res
      .status(404)
      .type("text/plain")
      .send(`Not found. Known: ${listCompanySlugs().join(", ")}`);
  }
  logHit(req, `page:${c.slug}`);
  res.type("html").send(renderCompany(c));
});

app.get("/hire/cv.pdf", (req, res) => {
  logHit(req, "cv:hire");
  sendCv(res, "hire");
});

app.get("/hire", (req, res) => {
  logHit(req, "page:hire");
  res.type("html").send(renderHire());
});

// Serve static build
app.use(express.static(path.join(__dirname, "portfolio/dist")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "portfolio/dist/index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Me.- server running on port ${PORT}`);
});
