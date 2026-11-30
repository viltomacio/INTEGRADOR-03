import Pessoa from './Pessoa.mjs';
import Titulo from './Titulo.mjs';

export default class PF extends Pessoa {
  #cpf;
  #titulo;
  #rg;

  setRG(rg) {
    if (rg) {
      this.#rg = rg;
      return true;
    }
    return false;
  }

  getRG() {
    return this.#rg;
  }

  setCPF(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    }
    return false;
  }

  getCPF() {
    return this.#cpf;
  }

  setTitulo(titulo) {
    if (titulo instanceof Titulo) {
      this.#titulo = titulo;
      titulo.setPF(this);
      return true;
    }
    return false;
  }

  getTitulo() {
    return this.#titulo;
  }
}
