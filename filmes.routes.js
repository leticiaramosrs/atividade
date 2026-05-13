const express = require("express");

const router = express.Router();

const filmes = require("../data/filmes");

router.get("/genero", (req, res) => {
  const { nome } = req.query;

  const filmesFiltrados = filmes.filter(
    (filme) => filme.genero === nome
  );

  res.json(filmesFiltrados);
});

module.exports = router;