const productsRouter = require("./productRouter");
const usersRouter = require("./userRouter");
const categoriesRouter = require("./categoryRouter");
const brandsRouter = require("./brandRouter");
const moviesRouter = require("./moviesRouter");

function routerApi(app) {
  app.use("/products", productsRouter);
  app.use("/users", usersRouter);
  app.use("/categories", categoriesRouter);
  app.use("/brands", brandsRouter);
  app.use("/movies", moviesRouter);
}

module.exports = routerApi;
