const express = require("express");
const routes = require("./routes/index");
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => res.json({ api: "Ruta Andina · Evaluación U2", estado: "ok" }));
app.use("/api", routes);

app.use((req, res) => res.status(404).json({ error: `No existe ${req.method} ${req.originalUrl}` }));
app.use(errorHandler);

module.exports = app;
