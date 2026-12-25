import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import compression from "compression";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Enable text compression for all responses (HTML, CSS, JS, SVG, XML, JSON, etc.)
  app.use(compression());

  // API health route (first to avoid conflict)
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");

    // Serve prerendered route HTML directly without trailing-slash redirect loops
    app.use((req, res, next) => {
      if (req.method !== "GET" || req.path === "/" || path.extname(req.path)) {
        return next();
      }
      const cleanPath = req.path.replace(/^\/+|\/+$/g, "");
      const candidate = path.resolve(distPath, cleanPath, "index.html");
      // Guard against path traversal
      if (!candidate.startsWith(distPath + path.sep)) {
        return res.status(400).send("Bad request");
      }
      if (fs.existsSync(candidate)) {
        res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
        return res.sendFile(candidate);
      }
      return next();
    });

    // Serve static files in production with proper caching
    app.use(express.static(distPath, {
      maxAge: '1y',
      immutable: true,
      redirect: false,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html') || filePath.endsWith('.xml') || filePath.endsWith('.txt') || filePath.endsWith('.json')) {
          res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      }
    }));

    // Return HTTP 404 with SPA HTML for unknown routes (prevents Soft-404 indexing)
    app.get("*", (req, res) => {
      res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
      res.status(404).sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting server:", err);
});
