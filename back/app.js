const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const app = express();
const PORT = process.env.PORT || 3000;
// Middlewares
app.use(cors()); // Habilita CORS para todas las solicitudes
app.use(express.json()); // Parsea cuerpos JSON en peticiones

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("¡Servidor funcionando correctamente por el pepe!");
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

db.getConnection()
  .then((conn) => {
    console.log("Conexión a MySQL exitosa!");
    conn.release();
  })
  .catch((err) => {
    console.error("Error de conexión a MySQL:", err);
  });

app.get("/generos", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM generos ORDER BY nombre");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/plataformas", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM plataformas");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/juegos", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT *, generos.nombre AS genero, juegos.nombre AS nombre, estatus.nombre AS estatus FROM `juegos` INNER JOIN generos ON juegos.idgenero = generos.idgenero INNER JOIN estatus ON juegos.idestatus = estatus.idestatus;");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/estatus", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM estatus");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/juegos_plataformas", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM juegos_plataformas");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/juegos_plataformas2", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM juegos_plataformas2");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/users", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
