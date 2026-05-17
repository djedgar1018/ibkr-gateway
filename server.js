/**
 * IBKR Client Portal Gateway proxy
 * Handles health checks and forwards to the Java gateway
 */
const https = require("https");
const http = require("http");
const { execSync, spawn } = require("child_process");
const fs = require("fs");

const PORT = process.env.PORT || 3000;
const GATEWAY_PORT = 5000;
const IBKR_ACCOUNT = process.env.IBKR_ACCOUNT_ID || "";

// Start status server
http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "running", account: IBKR_ACCOUNT, gateway_port: GATEWAY_PORT }));
    return;
  }

  // Forward all other requests to the IBKR gateway
  const options = {
    hostname: "localhost",
    port: GATEWAY_PORT,
    path: req.url,
    method: req.method,
    headers: req.headers,
    rejectUnauthorized: false,
  };

  const proxyReq = https.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res);
  });

  proxyReq.on("error", (e) => {
    res.writeHead(503, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Gateway unavailable", detail: e.message }));
  });

  req.pipe(proxyReq);
}).listen(PORT, () => {
  console.log(`IBKR Gateway proxy listening on port ${PORT}`);
  console.log(`Account: ${IBKR_ACCOUNT}`);
  console.log(`Forwarding to gateway on port ${GATEWAY_PORT}`);
});
