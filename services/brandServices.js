const faker = require("faker");

class brandServices {
  constructor() {
    this.brands = [];
    this.generate();
  }

  generate() {
    const limit = 10;
    for (let index = 0; index < limit; index++) {
      this.brands.push({
        id: index + 1,
        brandName: faker.company.companyName(),
        description: faker.commerce.productMaterial(),
        active: faker.datatype.boolean(),
      });
    }
  }

  create(data) {
    const newBrand = {
      id: this.brands.length + 1,
      brandName: data.brandName || faker.company.companyName(),
      description: data.description || faker.commerce.productMaterial(),
      active: data.active ?? faker.datatype.boolean(),
    };
    this.brands.push(newBrand);
    return newBrand;
  }

  getAll() {
    return this.brands;
  }

  getById(id) {
    return this.brands.find(b => b.id == id);
  }

  update(id, changes) {
    const index = this.brands.findIndex(b => b.id == id);
    if (index === -1) {
      throw new Error("Marca no encontrada");
    }
    const brand = this.brands[index];
    this.brands[index] = { ...brand, ...changes };
    return this.brands[index];
  }

  delete(id, products) {
    const usedInProduct = products.some(p => p.brandId === parseInt(id, 10));
    if (usedInProduct) {
      throw new Error("No se puede eliminar la marca: hay productos asociados");
    }
    const index = this.brands.findIndex(b => b.id == id);
    if (index === -1) {
      throw new Error("Marca no encontrada");
    }
    const deleted = this.brands.splice(index, 1);
    return deleted[0];
  }
}

module.exports = new brandServices();
