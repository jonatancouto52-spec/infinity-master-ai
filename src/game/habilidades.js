const habilidades = {

  golpePoderoso: {
    nome: "Golpe Poderoso",
    tipo: "ataque",
    custoMana: 0,
    dano: "1d8",
    atributo: "forca"
  },

  resistenciaFisica: {
    nome: "Resistência Física",
    tipo: "defesa",
    custoMana: 0,
    efeito: "Aumenta a resistência do personagem."
  },


  conjuracao: {
    nome: "Conjuração",
    tipo: "magia",
    custoMana: 5,
    dano: "1d8",
    atributo: "inteligencia"
  },

  conhecimentoArcano: {
    nome: "Conhecimento Arcano",
    tipo: "passiva",
    custoMana: 0,
    efeito: "Permite utilizar conhecimentos mágicos."
  },


  ataqueFurtivo: {
    nome: "Ataque Furtivo",
    tipo: "ataque",
    custoMana: 0,
    dano: "1d6",
    atributo: "destreza"
  },

  evasao: {
    nome: "Evasão",
    tipo: "defesa",
    custoMana: 0,
    efeito: "Aumenta a capacidade de evitar ataques."
  },


  curaDivina: {
    nome: "Cura Divina",
    tipo: "cura",
    custoMana: 8,
    cura: "1d8",
    atributo: "sabedoria"
  },

  protecaoSagrada: {
    nome: "Proteção Sagrada",
    tipo: "defesa",
    custoMana: 5,
    efeito: "Concede proteção contra ataques."
  },


  furia: {
    nome: "Fúria",
    tipo: "buff",
    custoMana: 0,
    efeito: "Aumenta o poder físico do Bárbaro."
  },

  golpeDevastador: {
    nome: "Golpe Devastador",
    tipo: "ataque",
    custoMana: 0,
    dano: "1d12",
    atributo: "forca"
  },


  tiroPreciso: {
    nome: "Tiro Preciso",
    tipo: "ataque",
    custoMana: 0,
    dano: "1d8",
    atributo: "destreza"
  },

  disparoRapido: {
    nome: "Disparo Rápido",
    tipo: "ataque",
    custoMana: 3,
    dano: "2d6",
    atributo: "destreza"
  }

};

export default habilidades;