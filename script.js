class PedidoDTO {
    constructor(cliente, telefone, bebida, doce, preco1, preco2){
        this.cliente = cliente;
        this.telefone = telefone;
        this.bebida = bebida;
        this.doce = doce;
        this.preco1 = preco1 || 0;
        this.preco2 = preco2 || 0;
    }

    validar() {
        if (!this.cliente){
            throw new Error("Nome Obrigatório");
        }
        if(!this.doce){
            throw new Error("Doce Obrigatório");
        }
        if (!this.telefone || this.telefone.length < 8) {
            throw new Error("Telefone Inválido!");
        }
        if(isNaN(this.preco2) || this.preco2 <= 0){
            throw new Error("Preço Inválido");
        }
        return true;
    }
}

let pedidos = [];

const precos = {
    "Coca Cola":8,
    "Guaraná Antartica":6,
    "Água":4,
    "Brigadeiro":5,
    "Bolo de Cenoura":10,
    "Bolo de Laranja":10,
    "Palha Italiana":15,
    "Copo da Felicidade":15
};

document.getElementById("bebida").addEventListener("change", function() {
    document.getElementById("preco1").value = precos [this.value] || "";
}),

document.getElementById("doce").addEventListener("change", function(){
    document.getElementById("preco2").value = precos [this.value] || "";
})

function adicionarPedido(){
    try{
        const cliente = document.getElementById("cliente").value;
        const telefone = document.getElementById("telefone").value;
        const bebida = document.getElementById("bebida").value;
        const doce = document.getElementById("doce").value;
        const preco1 = parseFloat(document.getElementById("preco1").value) || 0;
        const preco2 = parseFloat(document.getElementById("preco2").value) || 0;

        const pedido = new PedidoDTO(cliente, telefone, bebida, doce, preco1, preco2);
        pedido.validar();

        pedidos.push(pedido);

        atualizarLista();

        document.getElementById("cliente").value = "";
        document.getElementById("telefone").value = "";
        document.getElementById("bebida").value = "";
        document.getElementById("doce").value = "";
        document.getElementById("preco1").value = "";
        document.getElementById("preco2").value = "";

    }catch(erro){
        alert(erro.message);
    }
}

function atualizarLista(){
    const lista = document.getElementById("listaPedidos");
    lista.innerHTML = "";

    pedidos.forEach((p) => {
        const li = document.createElement("li");
        
        li.innerHTML = `
            Cliente: ${p.cliente} <br>
            Bebida: ${p.bebida} <br>
            Doce: ${p.doce} <br>
            Preço: R$ ${(p.preco1 + p.preco2).toFixed(2)}
        `;

        lista.appendChild(li);
    });

    const total = pedidos.reduce((soma, p) => soma + (p.preco1 + p.preco2),0);
    document.getElementById("totalPedidos").innerText = "Total: R$" + total.toFixed(2); 
}