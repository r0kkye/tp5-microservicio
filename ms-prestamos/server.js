const express = require("express");
const app = express();

app.use(express.json());

app.post("/api/prestamos", async (req, res) => {
  const { id_libro, nombre_usuario } = req.body;

  try {
    const respuesta = await fetch(`http://localhost:3000/api/libros/${id_libro}`);

    if (respuesta.ok) {
      const libro = await respuesta.json();
      return res.status(201).json({
        mensaje: "Prestamo aprobado",
        usuario: nombre_usuario,
        libro: libro.titulo
      });
    } else {
      return res.status(400).json({ error: "El libro no esta disponible" });
    }
  } catch (error) {
    return res.status(500).json({
      error: "El servicio de catalogo no responde. Intente mas tarde"
    });
  }
});

app.listen(3001, () => {
  console.log("Prestamos funcionando en http://localhost:3001");
});
