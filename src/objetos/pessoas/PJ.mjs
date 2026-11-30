import Pessoa from './Pessoa.mjs';
import IE from './IE.mjs';

export default class PJ extends Pessoa {
  #cnpj;
  #ie;
  #razaoSocial;

  setRazaoSocial(razaoSocial) {
    if (razaoSocial) {
      this.#razaoSocial = razaoSocial;
      return true;
    }
    return false;
  }

  getRazaoSocial() {
    return this.#razaoSocial;
  }

  setCNPJ(cnpj) {
    if (cnpj && cnpj.length >= 14) {
      this.#cnpj = cnpj;
      return true;
    }
    return false;
  }

  getCNPJ() {
    return this.#cnpj;
  }

  setIE(ie) {
    if (ie instanceof IE) {
      this.#ie = ie;
      ie.setPJ(this);
      return true;
    }
    return false;
  }

  getIE() {
    return this.#ie;
  }
}
