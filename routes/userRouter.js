const express = require("express");
const faker = require("faker");

const router = express.Router();

// Generamos usuarios de prueba
const users = [];
const totalUsers = 10;
for (let index = 0; index < totalUsers; index++) {
  users.push({
    id: index + 1,
    name: faker.name.findName(),
    username: faker.internet.userName(),
    password: faker.internet.password(),
    email: faker.internet.email()
  });
}

// Obtener todos los usuarios
router.get("/", (req, res) => {
  const { size } = req.query;
  const limit = size ? parseInt(size, 10) : users.length;
  res.status(200).json(users.slice(0, limit));
});

// Obtener usuario por id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === parseInt(id, 10));
  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ message: "Usuario no encontrado" });
  }
});

// Crear usuario
router.post("/", (req, res) => {
  const body = req.body;
  const newUser = {
    id: users.length + 1,
    name: body.name || faker.name.findName(),
    username: body.username || faker.internet.userName(),
    password: body.password || faker.internet.password(),
    email: body.email || faker.internet.email()
  };
  users.push(newUser);
  res.status(201).json({
    message: "Usuario creado",
    data: newUser,
  });
});

// Actualizar
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const body = req.body;
  const user = users.find(u => u.id === parseInt(id, 10));

  if (user) {
    if (body.name) user.name = body.name;
    if (body.username) user.username = body.username;
    if (body.password) user.password = body.password;
    if (body.email) user.email = body.email;

    res.status(200).json({
      message: "Usuario actualizado",
      data: user,
    });
  } else {
    res.status(404).json({ message: "Usuario no encontrado" });
  }
});

// Eliminar usuario
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const index = users.findIndex(u => u.id === parseInt(id, 10));

  if (index !== -1) {
    const deleted = users.splice(index, 1);
    res.status(200).json({
      message: "Usuario eliminado",
      data: deleted[0],
    });
  } else {
    res.status(404).json({ message: "Usuario no encontrado" });
  }
});

module.exports = router;
