const express = require("express");
const app = express();

const libros = [
  { id: 1, titulo: "El Principito", stock: 5 },
  { id: 2, titulo: "Cien años de soledad", stock: 3 },
  { id: 3, titulo: "Harry Potter", stock: 0 }
];

app.get("/api/libros/:id", (req, res) => {
  const id = Number(req.params.id);
  const libro = libros.find(l => l.id === id);

  if (libro && libro.stock > 0) {
    return res.status(200).json(libro);
  } else {
    return res.status(404).json({ error: "Libro no encontrado o sin stock" });
  }
});

app.listen(3000, () => {
  console.log("Catalogo funcionando en http://localhost:3000");
});
