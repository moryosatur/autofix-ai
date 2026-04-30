import { express, createServer as createViteServer } from 'vite';
import expressApp from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = expressApp();
  const PORT = 3000;

  app.use(expressApp.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", version: "1.0.0" });
  });

  // Mock Diagnostic Logic
  app.post("/api/diagnose", (req, res) => {
    // In a real app, we'd use Gemini here to process image/data
    res.json({
      timestamp: new Date().toISOString(),
      issues: [
        {
          id: "batt_01",
          type: "battery",
          title: "Battery Weak",
          description: "Voltage drop detected under load. Expected life: < 3 months.",
          severity: "critical",
          confidence: 0.94,
          value: "70%"
        },
        {
          id: "conn_01",
          type: "electrical",
          title: "Loose Connection",
          description: "High resistance at negative terminal. Signal loss probable.",
          severity: "warning",
          confidence: 0.88,
          value: "45%"
        }
      ],
      roadmap: [
        { step: 1, title: "Inspect battery terminals", description: "Check for white crusty deposits or loose nuts." },
        { step: 2, title: "Check voltage", description: "Use a multimeter to ensure resting voltage is 12.6V+." },
        { step: 3, title: "Restart engine", description: "Clear codes and monitor for recurrence." }
      ],
      estimate: { min: 80, max: 150, currency: "USD", currencySymbol: "$" }
    });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(expressApp.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
