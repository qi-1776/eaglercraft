k1llerwhale_SMP - Render deployment template (EaglercraftX 1.12.2)
=================================================================

WHAT THIS IS
-------------
This is a legal, open-source template that helps you deploy a WebSocket (wss://) front-end
for an EaglercraftX 1.12.2 server on Render. THIS PACKAGE DOES NOT INCLUDE any Eaglercraft,
Minecraft, or Mojang assets or server binaries (those are copyrighted).

YOU MUST DOWNLOAD THE OFFICIAL `eaglercraftx-1.12-server.jar` YOURSELF and place it into
the project root (the same folder as server.js) before attempting to run the actual
game server.

WHERE TO GET THE SERVER JAR
---------------------------
- Visit the official Eaglercraft/EaglercraftX GitHub repository or the repository you trust.
- Download the server JAR named something like: eaglercraftx-1.12-server.jar
- Verify authenticity and license before using.

HOW TO USE THIS TEMPLATE (quick steps)
--------------------------------------
1. Create a new GitHub repository and push the contents of this template.
2. Add the official `eaglercraftx-1.12-server.jar` to the repository root (or use a Render volumes/secret for large files).
   NOTE: Some Git hosts discourage committing large binary files. Instead you can upload the jar directly to the Render service using their file upload or use a build step that downloads the jar from a URL you control.
3. On Render:
   - Create a new Web Service.
   - Connect the GitHub repo.
   - Environment: Node
   - Build Command: npm install
   - Start Command: npm start
   - Port: leave default (Render provides PORT via environment)
4. After deployment, Render will give you an HTTPS URL like:
     https://<your-app>.onrender.com
   Convert that to the Eaglercraft address in the client:
     wss://<your-app>.onrender.com

RUNNING THE ACTUAL SERVER (notes)
---------------------------------
- The placeholder server.js in this template is intentionally simple and only provides
  health endpoints. It DOES NOT start the Java server.
- To run the real Eaglercraft server you will need to either:
  a) Replace server.js with the official startup script that launches the Java jar, or
  b) Modify server.js to spawn a Java child process:
     const { spawn } = require('child_process');
     const proc = spawn('java', ['-jar', 'eaglercraftx-1.12-server.jar', 'nogui'], { stdio: 'inherit' });
  c) Ensure Render supports running Java processes or use a Docker deployment on Render or use a VPS.
- Port mapping: Eaglercraft WebSockets typically run on port 443 (wss). Render forwards TLS/HTTPS traffic to your service.

SECURITY & LEGAL
----------------
- Do NOT distribute Minecraft/Mojang-protected files without permission.
- Ensure you comply with the EULA and the licenses of any third-party repos you use.
- If you want a private server, configure a whitelist in the server config and/or use a login plugin.

TROUBLESHOOTING
---------------
- If Render cannot run Java, consider using a Docker-based Render service or a VPS.
- Check Render logs for startup errors.
- If your jar is large, consider hosting the jar externally and downloading it at deploy time with a build step.

CONTACT
-------
- If you want, I can provide exact example commands to:
  * spawn the Java process from server.js
  * or produce a Dockerfile that runs the server (recommended for full server functionality).
