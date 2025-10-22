/**
 * Placeholder server.js for Render deployment.
 * IMPORTANT: This file does NOT contain Eaglercraft or Minecraft assets.
 * You MUST place the official `eaglercraftx-1.12-server.jar` into the project root
 * (same folder as this file) before deploying. See README.txt for details.
 *
 * This placeholder starts an Express app and serves a health endpoint so Render
 * can keep the service alive. It does not run Java/Minecraft itself.
 *
 * When you have the official server jar, replace this file with the server's
 * startup script (or modify this to spawn a Java process).
 */
const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 443;

app.get('/', (req, res) => {
  res.send('k1llerwhale_SMP placeholder - place eaglercraftx-1.12-server.jar in project root and follow README.');
});

app.get('/health', (req, res) => {
  res.json({status: 'ok', server: 'k1llerwhale_SMP'});
});

app.get('/jar-status', (req, res) => {
  const jarPath = path.join(process.cwd(), 'eaglercraftx-1.12-server.jar');
  fs.access(jarPath, fs.constants.F_OK, (err) => {
    if (err) return res.json({found: false, message: 'jar not found'});
    res.json({found: true, message: 'jar present'});
  });
});

const server = app.listen(PORT, () => {
  console.log(`Placeholder server running on port ${PORT}`);
});

module.exports = server;
