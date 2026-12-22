const http = require("http");
const fs = require("fs");

const PORT = Number(process.env.PORT || 4001);
const BASE_DIR = __dirname;

const sendJson = (res, data) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  console.log(PORT, req.method, req.url);

  if (req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
    });

    return res.end(fs.readFileSync(`${BASE_DIR}/index.html`));
  }

  if (req.url === "/api/who") {
    return sendJson(res, {
      server: PORT,
    });
  }

  if (req.url === "/api/time") {
    return sendJson(res, {
      server: PORT,
      time: new Date().toISOString(),
    });
  }

  if (req.method === "POST" && req.url === "/api/login") {
    req.resume();

    return sendJson(res, {
      ok: true,
      server: PORT,
    });
  }

  if (req.method === "POST" && req.url === "/api/stop") {
    sendJson(res, {
      stopped: PORT,
    });

    return setTimeout(() => process.exit(0), 100);
  }

  if (req.url === "/api/headers") {
    return sendJson(res, {
      server: PORT,
      received: req.headers,
    });
  }

  if (req.url === "/api/big") {
    const items = Array.from({ length: 300 }, (_, id) => ({
      id,
      name: "item",
      server: PORT,
    }));

    return sendJson(res, items);
  }

  if (req.method === "POST" && req.url === "/api/upload") {
    let totalBytes = 0;

    req.on("data", (chunk) => {
      totalBytes += chunk.length;
    });

    return req.on("end", () => {
      sendJson(res, {
        server: PORT,
        bytes: totalBytes,
      });
    });
  }

  if (req.url === "/api/slow") {
    return setTimeout(() => {
      sendJson(res, {
        server: PORT,
      });
    }, 5000);
  }

  res.writeHead(404);
  res.end("not found");
});

server.listen(PORT, "127.0.0.1");
