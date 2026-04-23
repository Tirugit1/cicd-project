const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    version: process.env.APP_VERSION || "1.0.0",
  });
});

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>CI/CD Demo App</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', sans-serif;
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .card {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 20px;
          padding: 48px 60px;
          text-align: center;
        }
        h1 { font-size: 2.2rem; margin-bottom: 10px; }
        p  { color: rgba(255,255,255,0.6); margin-bottom: 28px; }
        .pills { display: flex; gap: 10px; justify-content: center; }
        .pill {
          background: rgba(255,255,255,0.1);
          border-radius: 30px;
          padding: 6px 18px;
          font-size: 13px;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>CI/CD Pipeline Live!</h1>
        <p>Docker + Nginx + GitHub Actions</p>
        <div class="pills">
          <span class="pill">Docker</span>
          <span class="pill">GitHub Actions</span>
          <span class="pill">Nginx</span>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
