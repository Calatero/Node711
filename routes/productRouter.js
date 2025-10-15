const express = require("express");
const router = express.Router();

// Importamos servicios
const productsService = require("../services/productsServices");
const categoryService = require("../services/categoryServices");
const brandService = require("../services/brandServices");

// Obtenemos todos los productos
router.get("/", (req, res) => {
  const { size } = req.query;
  const products = productsService.getAll();
  const limit = size ? parseInt(size, 10) : products.length;
  res.status(200).json(products.slice(0, limit));
});

// Obtenemos los producto por id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const product = productsService.getById(id);
  if (product) {
    res.status(200).json(product);
  } else {
    res.status(404).json({ message: "Producto no encontrado" });
  }
});

// Obtener productos por categoría
router.get("/category/:categoryId", (req, res) => {
  const { categoryId } = req.params;
  const products = productsService.getAll();
  const filtered = products.filter(p => p.categoryId === parseInt(categoryId, 10));
  res.status(200).json(filtered);
});

// Obtener los productos por marca
router.get("/brand/:brandId", (req, res) => {
  const { brandId } = req.params;
  const products = productsService.getAll();
  const filtered = products.filter(p => p.brandId === parseInt(brandId, 10));
  res.status(200).json(filtered);
});

// Crear producto
router.post("/", (req, res) => {
  const body = req.body;

  // Validar categoría
  const categories = categoryService.getAll();
  const categoryExists = categories.some(c => c.id === body.categoryId);
  if (!categoryExists) {
    return res.status(400).json({
      message: "No se puede crear el producto  ya que es unacategoría inválida o eliminada",
    });
  }

  // Validar marca
  const brands = brandService.getAll();
  const brandExists = brands.some(b => b.id === body.brandId);
  if (!brandExists) {
    return res.status(400).json({
      message: "No se puede crear el producto ya que es una marca inválida o eliminada",
    });
  }

  // Crear producto
  const newProduct = productsService.create(body);
  res.status(201).json(newProduct);
});

// Actualizar producto
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const updated = productsService.update(id, body);
    res.status(200).json({ message: "Producto actualizado tio", data: updated });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

// Eliminar producto
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  try {
    const deleted = productsService.delete(id);
    res.status(200).json({ message: "Producto eliminado chaval", data: deleted });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = router;
