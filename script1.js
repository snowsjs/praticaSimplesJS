let titulo = document.getElementById("titulo");

titulo.innerText = "Lista Dinâmica com JavaScript";

function adicionarTarefa(){

let input = document.getElementById("inputTarefa");
console.log(input.value);


    
    let lista = document.getElementById("listaTarefas");
    
    let novaTarefa = document.createElement("li");
    novaTarefa.innerText = input.value;
    lista.appendChild (novaTarefa);
    
  

    input.value = "";
    
  } 

   let tarefas = []
function adicionarTarefa(){

   let input = document.getElementById("inputTarefa");
  tarefas.push(input.value);
  console.log(tarefas);


  }


