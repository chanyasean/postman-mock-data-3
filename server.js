const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(middlewares);

server.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

server.use(async (req, res, next) => {
  await new Promise((r) => setTimeout(r, 300));
  next();
});

server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 JSON Server running on http://localhost:${PORT}`);
});
