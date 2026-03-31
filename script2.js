let tarefas = [];

function renderizarLista() {
    let lista = document.getElementById("listaTarefas");
    lista.innerHTML = ""; 

    for(let i = 0; i < tarefas.length; i++) { 
        let item = document.createElement("li");
        item.innerText = tarefas[i];
        lista.appendChild(item);
    }
}

function adicionarTarefa() {
    let input = document.getElementById("inputTarefa"); 
    
    tarefas.push(input.value);
    input.value = ""; 
    
    renderizarLista();
}