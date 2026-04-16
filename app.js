import { Tarefa } from './classes.js';
import { gerarId, validarDescricao } from './utils.js';


let tarefas = [];

function atualizarLista() {
  const ul = document.getElementById('listaTarefas');
  ul.innerHTML = '';
  tarefas.forEach(tarefa => {
    const li = document.createElement('li');
    li.textContent = tarefa.descricao;
    if (tarefa.feita) li.style.textDecoration = "line-through";
    li.addEventListener('click', () => alternarTarefa(tarefa.id));
    ul.appendChild(li);
  });
}

function alternar