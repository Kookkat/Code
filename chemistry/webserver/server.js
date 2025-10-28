const express = require("express");
const path = require("path");
const http = require("http");
const {Server} = require("ws");
const app = express();

app.use(express.static(path.join(__dirname,"public")))
app.get("/periodic.json", async (req, res) => {
  return res.status(200).json(require("../periodic.json"));
});

app.get("/", (req, res) => {
  return res.sendFile(path.join(__dirname, "..", "start.html"));
});

app.get("/game", (req, res) => {
  return res.sendFile(path.join(__dirname, "public", "game.html"));
});
const server = http.createServer(app);

server.listen(24069, () => {
  console.log(`App listening http://localhost:24069`);
});
let clients = [];
const wss = new Server({ server });
wss.on("connection", (ws) => {
clients.push(ws);
  console.log("Client connected to WebSocket");
  ws.on("message", (message) => {
    clients.filter(c=> c !== ws).forEach(c => c.send(message));
  });
  ws.on("close", () => {
    console.log("Client disconnected from WebSocket");
    clients = clients.filter(c => c !== ws)
  });
  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
  });
});
