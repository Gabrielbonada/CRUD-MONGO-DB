let editandoId = null;


async function salvar() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();

  if (!nome || !email) {
    alert("Nome e Email são obrigatórios!");
    return;
  }

  if (editandoId) {
    // EDITAR
    await fetch(`/usuarios/${editandoId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email, telefone }),
    });

    editandoId = null;
  } else {
    // CRIAR
    await fetch("/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email, telefone }),
    });
  }

  limparCampos();
  carregar();
}


async function carregar() {
  const resposta = await fetch("/usuarios");
  const usuarios = await resposta.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  usuarios.forEach((usuario) => {
    lista.innerHTML += `
      <li>
        <div>
          <strong>${usuario.nome}</strong><br>
          ${usuario.email}<br>
          ${usuario.telefone || ""}
        </div>
        <div>
          <button onclick="prepararEdicao('${usuario._id}', '${usuario.nome}', '${usuario.email}', '${usuario.telefone || ""}')">Editar</button>
          <button onclick="excluir('${usuario._id}')">Excluir</button>
        </div>
      </li>
    `;
  });
}

/* ===============================
   ✏️ PREPARAR EDIÇÃO
=============================== */
function prepararEdicao(id, nome, email, telefone) {
  document.getElementById("nome").value = nome;
  document.getElementById("email").value = email;
  document.getElementById("telefone").value = telefone;

  editandoId = id;
}

/* ===============================
   ❌ EXCLUIR
=============================== */
async function excluir(id) {
  if (!confirm("Tem certeza que deseja excluir?")) return;

  await fetch(`/usuarios/${id}`, {
    method: "DELETE",
  });

  carregar();
}

/* ===============================
   🧹 LIMPAR CAMPOS
=============================== */
function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("email").value = "";
  document.getElementById("telefone").value = "";
}

carregar();

/* =========================
   📞 MÁSCARA TELEFONE
========================= */

const telefoneInput = document.getElementById("telefone");

if (telefoneInput) {
  telefoneInput.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "");

    if (valor.length > 11) {
      valor = valor.slice(0, 11);
    }

    if (valor.length > 6) {
      valor = valor.replace(/(\d{2})(\d{5})(\d+)/, "($1) $2-$3");
    } else if (valor.length > 2) {
      valor = valor.replace(/(\d{2})(\d+)/, "($1) $2");
    } else if (valor.length > 0) {
      valor = valor.replace(/(\d+)/, "($1");
    }

    e.target.value = valor;
  });
}
carregar();
