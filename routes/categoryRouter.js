const express = require("express");
const router = express.Router();

//importamos nuestros servicios
const categoryService = require("../services/categoryServices");
const productsService = require("../services/productsServices");

// Obtener todas las categorías
router.get("/", (req, res) => {
  const { size } = req.query;
  const categories = categoryService.getAll();
  const limit = size ? parseInt(size, 10) : categories.length;
  res.status(200).json(categories.slice(0, limit));
});

// Obtener categoría por id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const category = categoryService.getById(id);
  if (category) {
    res.status(200).json(category);
  } else {
    res.status(404).json({ message: "Categoría no encontrada" });
  }
});

// Crear categoría
router.post("/", (req, res) => {
  const body = req.body;
  const newCategory = categoryService.create(body);
  res.status(201).json({
    message: "Categoría creada",
    data: newCategory,
  });
});

// Actualizar categoría
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const updated = categoryService.update(id, body);
    res.status(200).json({
      message: "Categoría actualizada",
      data: updated,
    });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Eliminar categoría
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const products = productsService.getAll();

  try {
    const deleted = categoryService.delete(id, products);
    res.status(200).json({
      message: "Categoría eliminada",
      data: deleted,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
