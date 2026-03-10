const Pessoa = require("../models/pessoa");

// Criar
exports.criarPessoa = async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    // ✅ Validação
    if (!nome || !email) {
      return res
        .status(400)
        .json({ mensagem: "Nome e Email são obrigatórios" });
    }

    const pessoa = await Pessoa.create({
      nome,
      email,
      telefone,
    });

    res.status(201).json(pessoa);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao criar pessoa" });
  }
};

// Listar (ordenado do mais recente para o mais antigo)
exports.listarPessoas = async (req, res) => {
  try {
    const pessoas = await Pessoa.find().sort({ dataCriacao: -1 });
    res.json(pessoas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar pessoas" });
  }
};

// Deletar
exports.deletarPessoa = async (req, res) => {
  try {
    await Pessoa.findByIdAndDelete(req.params.id);
    res.json({ mensagem: "Deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao deletar" });
  }
};
