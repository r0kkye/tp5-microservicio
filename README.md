Direcciones utilizadas en Postman
- localhost:3000: corresponde al microservicio Catálogo.
- localhost:3001: corresponde al microservicio Préstamos.
localhost hace referencia a la computadora donde se ejecutan los servidores. Los puertos 3000 y 3001 se establecen en el código de cada microservicio.

Rutas utilizadas:
- GET: http://localhost:3000/api/libros/1
- POST: http://localhost:3001/api/prestamos

{
  "id_libro": 1,
  "nombre_usuario": "Rosario"
}

{
  "id_libro": 3,
  "nombre_usuario": "Rosario"
}
