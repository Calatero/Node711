const faker = require("faker");

class categoryServices {
  constructor() {
    this.categories = [];
    this.generate();
  }

  generate() {
    const limit = 10;
    for (let index = 0; index < limit; index++) {
      this.categories.push({
        id: index + 1,
        categoryName: faker.commerce.department(),
        description: faker.commerce.productAdjective(),
        active: faker.datatype.boolean(),
      });
    }
  }

  create(data) {
    const newCategory = {
      id: this.categories.length + 1,
      categoryName: data.categoryName || faker.commerce.department(),
      description: data.description || faker.commerce.productAdjective(),
      active: data.active ?? faker.datatype.boolean(),
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  getAll() {
    return this.categories;
  }

  getById(id) {
    return this.categories.find(c => c.id == id);
  }

  update(id, changes) {
    const index = this.categories.findIndex(c => c.id == id);
    if (index === -1) {
      throw new Error("Categoría no encontrada");
    }
    const category = this.categories[index];
    this.categories[index] = { ...category, ...changes };
    return this.categories[index];
  }

  delete(id, products) {
    const usedInProduct = products.some(p => p.categoryId === parseInt(id, 10));
    if (usedInProduct) {
      throw new Error("No se puede eliminar la categoría: hay productos asociados");
    }
    const index = this.categories.findIndex(c => c.id == id);
    if (index === -1) {
      throw new Error("Categoría no encontrada");
    }
    const deleted = this.categories.splice(index, 1);
    return deleted[0];
  }
}

module.exports = new categoryServices();
