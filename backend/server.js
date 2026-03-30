// server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // permite llamadas desde otros orígenes (tu frontend)
app.use(express.json()); // permite recibir JSON en requests

// Endpoint de prueba
app.get("/ping", (req, res) => {
  res.send("pong"); // devuelve "pong" al frontend o Postman
});

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
