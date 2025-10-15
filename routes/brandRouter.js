const express = require("express");
const router = express.Router();
const brandService = require("../services/brandServices");
const productsService = require("../services/productsServices");

// Obtener todas las marcas
router.get("/", (req, res) => {
  const { size } = req.query;
  const brands = brandService.getAll();
  const limit = size ? parseInt(size, 10) : brands.length;
  res.status(200).json(brands.slice(0, limit));
});

// para obtener marca por id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const brand = brandService.getById(id);
  if (brand) {
    res.status(200).json(brand);
  } else {
    res.status(404).json({ message: "Marca no encontrada" });
  }
});

// para crear marca
router.post("/", (req, res) => {
  const body = req.body;
  const newBrand = brandService.create(body);
  res.status(201).json({
    message: "Marca creada",
    data: newBrand,
  });
});

// para actualizar marca
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const updated = brandService.update(id, body);
    res.status(200).json({
      message: "Marca actualizada",
      data: updated,
    });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// para eliminar marca
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const products = productsService.getAll();

  try {
    const deleted = brandService.delete(id, products);
    res.status(200).json({
      message: "Marca eliminada",
      data: deleted,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
