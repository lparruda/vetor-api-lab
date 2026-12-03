const http = require("http");

const port = process.env.PORT || 8080;
const version = process.env.APP_VERSION || "v1-lab";
const secretConfigured = Boolean(process.env.VETOR_SECRET);

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        status: "ok",
        version,
        secretConfigured,
      })
    );
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      message: "Vetor DevOps Lab ativo na GCP",
      version,
      secretConfigured,
      path: req.url,
    })
  );
});

server.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
