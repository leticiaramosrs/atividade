const express = require("express");

const filmesRoutes = require("./routes/filmes.routes");
const clientesRoutes = require("./routes/clientes.routes");

const app = express();

app.use(express.json());

app.use("/filmes", filmesRoutes);
app.use("/clientes", clientesRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});