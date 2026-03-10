const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ===============================
// 🔧 Middlewares
// ===============================
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// ===============================
// 🔌 Conexão com MongoDB
// ===============================
mongoose
  .connect("mongodb://127.0.0.1:27017/rede")
  .then(() => console.log("✅ MongoDB conectado"))
  .catch((err) => console.log("❌ Erro Mongo:", err));

// ===============================
// 📦 Model
// ===============================
const UsuarioSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  telefone: {
    type: String,
  },
  dataCriacao: {
    type: Date,
    default: Date.now,
  },
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

// ===============================
// 🚀 ROTAS CRUD
// ===============================

// ✅ Criar usuário
app.post("/usuarios", async (req, res) => {
  try {
    console.log("BODY RECEBIDO:", req.body); // 👈 COLOCA AQUI

    const { nome, email, telefone } = req.body;

    if (!nome || !email) {
      return res.status(400).json({ erro: "Nome e email são obrigatórios" });
    }

    if (nome.length > 50) {
      return res.status(400).json({ erro: "Nome muito longo (máx 50)" });
    }

    if (email.length > 100) {
      return res.status(400).json({ erro: "Email muito longo (máx 100)" });
    }

    if (telefone) {
      const telefoneLimpo = telefone.replace(/\D/g, "");

      if (telefoneLimpo.length > 11) {
        return res.status(400).json({ erro: "Telefone inválido" });
      }
    }

    const novoUsuario = new Usuario({
      nome,
      email,
      telefone,
    });

    await novoUsuario.save();
    res.status(201).json(novoUsuario);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// ✅ Listar usuários (COM BUSCA + ORDEM)
app.get("/usuarios", async (req, res) => {
  try {
    const { nome } = req.query;

    let filtro = {};

    // 🔎 BUSCA POR NOME (DESAFIO 2)
    if (nome) {
      filtro.nome = { $regex: nome, $options: "i" };
    }

    // 📅 ORDENAR DO MAIS RECENTE PARA O MAIS ANTIGO (DESAFIO 3)
    const usuarios = await Usuario.find(filtro).sort({ dataCriacao: -1 });

    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// ✅ Buscar por ID
app.get("/usuarios/:id", async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.json(usuario);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// ✅ Atualizar usuário
app.put("/usuarios/:id", async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    if (!nome || !email) {
      return res.status(400).json({
        erro: "Nome e email são obrigatórios",
      });
    }

    const usuarioAtualizado = await Usuario.findByIdAndUpdate(
      req.params.id,
      {
        nome,
        email,
        telefone,
      },
      { new: true },
    );

    if (!usuarioAtualizado) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.json(usuarioAtualizado);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// ✅ Deletar
app.delete("/usuarios/:id", async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.json({ mensagem: "Usuário removido com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// ===============================
// 🌍 Servidor
// ===============================
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
