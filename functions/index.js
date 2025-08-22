// This version is for hosting on services like Render

const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const port = process.env.PORT || 10000; // Render provides the PORT environment variable

// Automatically allow cross-origin requests
app.use(cors({ origin: true }));

// Proxy for CollegeSport
app.use("/collegesport", createProxyMiddleware({
  target: "https://www.collegesport.co.nz",
  changeOrigin: true,
  pathRewrite: {
    "^/collegesport": "", // Removes /collegesport from the path
  },
}));

// Proxy for Auckland Rugby
app.use("/aucklandrugby", createProxyMiddleware({
  target: "https://www.aucklandrugby.co.nz",
  changeOrigin: true,
  pathRewrite: {
    "^/aucklandrugby": "", // Removes /aucklandrugby from the path
  },
}));

// Start the server
app.listen(port, () => {
  console.log(`Proxy server listening on port ${port}`);
});