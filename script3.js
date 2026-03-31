let tarefas = [];

function renderizarLista() {
    let lista = document.querySelector("#listaTarefas");
    lista.innerHTML = "";

    tarefas.forEach((texto, index) => {
        let item = document.createElement("li");
        item.innerText = texto;

        item.onclick = function() {
            tarefas.splice(index, 1);
            renderizarLista();
        };

        lista.appendChild(item);
    });

    document.getElementById("contador").innerText = "Tarefas: " + tarefas.length;
}

function adicionarTarefa() {
    let input = document.querySelector("#inputTarefa");

    if (input.value.trim() === "") {
        alert("Digite uma tarefa válida");
        return;
    }

    tarefas.push(input.value);
    input.value = "";
    renderizarLista();
}
function limparLista() {
    tarefas = [];
    renderizarLista();
}