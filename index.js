const express = require("express");
const routerApi = require("./routes/rutas");

const app = express();
const port = 3000;

app.use(express.json());

// Montar todas las rutas de la carpeta routes
routerApi(app);

app.listen(port, () => {
  console.log("Servidor corriendo en puerto " + port);
});
