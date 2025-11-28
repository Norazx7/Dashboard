// -------------------- NAV --------------------
function mostrarTela(tela) {
    document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
    document.getElementById(tela).classList.add("ativa");
}

// -------------------- DARK / LIGHT --------------------
function toggleTheme() {
    document.body.classList.toggle("light-mode");
    localStorage.setItem("tema", document.body.classList.contains("light-mode"));
}

// manter tema salvo
if (localStorage.getItem("tema") === "true") {
    document.body.classList.add("light-mode");
}

// -------------------- PRODUTOS FAKE --------------------
const produtos = [
    { nome: "iPhone 14", preco: 5999, desc: "Smartphone premium Apple", img: "https://i.imgur.com/T8Fz9Rc.jpeg" },
    { nome: "Headset Gamer RGB", preco: 399, desc: "Som 7.1 com microfone", img: "https://i.imgur.com/kHc03nU.png" },
    { nome: "Monitor 27'' 144Hz", preco: 1299, desc: "Monitor gamer Full HD", img: "https://i.imgur.com/QFf4AWk.jpeg" },
    { nome: "Mouse Gamer RGB", preco: 199, desc: "6 botões, 7200 DPI", img: "https://i.imgur.com/j2o9M8K.jpeg" },
    { nome: "Teclado Mecânico", preco: 299, desc: "Switch Blue RGB", img: "https://i.imgur.com/pGnA4um.jpeg" }
];

// -------------------- CLIENTES FAKE --------------------
const clientesFake = [
    { nome: "Carlos Henrique", compras: 12 },
    { nome: "Adrielle Brida", compras: 7 },
    { nome: "Fernanda Souza", compras: 3 },
    { nome: "Witorio Bandeira", compras: 18 },
    { nome: "João Mendes", compras: 5 },
    { nome: "Letícia Andrade", compras: 11 },
    { nome: "Mariana Ribeiro", compras: 8 },
    { nome: "Gabriel Pontes", compras: 4 }
];

// -------------------- CARREGAR PRODUTOS --------------------
function carregarProdutos() {
    const div = document.getElementById("listaProdutos");
    div.innerHTML = "";

    produtos.forEach((p, i) => {
        div.innerHTML += `
            <div class="item">
                <img src="${p.img}">
                <div class="item-info">
                    <h3>${p.nome}</h3>
                    <p>R$ ${p.preco.toFixed(2)}</p>
                </div>
                <button class="btn" onclick="abrirDetalhes(${i})">Detalhes</button>
            </div>
        `;
    });
}

// -------------------- CARREGAR CLIENTES --------------------
function carregarClientes() {
    const div = document.getElementById("listaClientes");
    div.innerHTML = "";

    clientesFake.forEach(c => {
        div.innerHTML += `
            <div class="item">
                <div class="item-info">
                    <h3>${c.nome}</h3>
                    <p>Compras: <strong>${c.compras}</strong></p>
                </div>
                <button class="btn">Ver Perfil</button>
            </div>
        `;
    });
}

// -------------------- MODAL DETALHES --------------------
function abrirDetalhes(i) {
    const p = produtos[i];

    document.getElementById("modalImg").src = p.img;
    document.getElementById("modalNome").innerText = p.nome;
    document.getElementById("modalPreco").innerText = "Preço: R$ " + p.preco.toFixed(2);
    document.getElementById("modalDesc").innerText = p.desc;

    document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}

// -------------------- DADOS DO DASHBOARD --------------------
const dados = {
    totalVendas: 15890,
    clientes: clientesFake.length,
    crescimento: 18,
    vendasMensais: [1200, 1800, 2400, 2100, 3000, 4800],
    produtos: ["Celular", "Fone", "Mouse", "Teclado", "Monitor"],
    produtosVendas: [40, 25, 15, 20, 10]
};

document.getElementById("totalVendas").innerText = `R$ ${dados.totalVendas.toFixed(2)}`;
document.getElementById("clientes").innerText = dados.clientes;
document.getElementById("crescimento").innerText = dados.crescimento + "%";

// gráficos
new Chart(document.getElementById("graficoVendas"), {
    type: "line",
    data: {
        labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
        datasets: [{
            label: "Vendas (R$)",
            data: dados.vendasMensais,
            borderWidth: 3
        }]
    }
});

new Chart(document.getElementById("graficoProdutos"), {
    type: "bar",
    data: {
        labels: dados.produtos,
        datasets: [{
            label: "Quantidade",
            data: dados.produtosVendas,
            borderWidth: 2
        }]
    }
});

// iniciar
carregarProdutos();
carregarClientes();
