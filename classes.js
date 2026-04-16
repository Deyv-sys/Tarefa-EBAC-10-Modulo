// Classe Tarefa
export class Tarefa {
  constructor(id, descricao, feita = false) {
    this.id = id;
    this.descricao = descricao;
    this.feita = feita;
  }
}