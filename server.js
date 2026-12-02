const http = require("http");

const port = process.env.PORT || 8080;
const version = process.env.APP_VERSION || "v1-lab";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", version }));
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      message: "Vetor DevOps Lab ativo na GCP",
      version,
      path: req.url,
    })
  );
});

server.listen(port, () => {
  console.log(`Servidor a correr na porta ${port}`);
});
