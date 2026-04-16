// Função para gerar um ID simples (apenas para exemplo)
export function gerarId() {
  return Math.floor(Math.random() * 100000);
}

// Função para validar descrição da tarefa
export function validarDescricao(descricao) {
  return descricao && descricao.trim().length > 0;
}
