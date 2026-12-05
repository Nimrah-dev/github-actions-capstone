const express = require("express");
const path = require("path");
const pkg = require("./package.json");

const app = express();

// public/ folder ki files (index.html) serve karo. "/" par index.html khulta hai.
app.use(express.static(path.join(__dirname, "public")));

// Health check: pipeline aur Docker isi se pooch kar dekhte hain ke app zinda hai
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// App ki info. GIT_SHA environment variable se commit ID aati hai (baad mein pipeline se denge)
app.get("/api/info", (req, res) => {
  res.json({
    name: pkg.name,
    version: pkg.version,
    commit: process.env.GIT_SHA || "local",
    node: process.version,
    uptimeSeconds: Math.round(process.uptime()),
  });
});

module.exports = app;
