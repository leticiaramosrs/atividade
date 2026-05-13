const express = require("express");

const router = express.Router();

const clientes = require("../data/clientes");


// CADASTRAR CLIENTE
router.post("/", (req, res) => {
  const { nome, email } = req.body;

  // verificar email duplicado
  const emailExiste = clientes.find(
    (cliente) => cliente.email === email
  );

  if (emailExiste) {
    return res.status(400).json({
      mensagem: "Email já cadastrado",
    });
  }

  const novoCliente = {
    id: clientes.length + 1,
    nome,
    email,
  };

  clientes.push(novoCliente);

  res.status(201).json(novoCliente);
});


// BUSCAR CLIENTE POR ID
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const cliente = clientes.find(
    (cliente) => cliente.id == id
  );

  if (!cliente) {
    return res.status(404).json({
      mensagem: "Cliente não encontrado",
    });
  }

  res.json(cliente);
});

module.exports = router;