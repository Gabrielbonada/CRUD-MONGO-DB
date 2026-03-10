const express = require("express");
const router = express.Router();
const pessoaController = require("../controllers/pessoaController");

router.post("/", pessoaController.criarPessoa);
router.get("/", pessoaController.listarPessoas);
router.delete("/:id", pessoaController.deletarPessoa);

module.exports = router;
