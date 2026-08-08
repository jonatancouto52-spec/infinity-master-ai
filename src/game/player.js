const player = {
  nome: "",
  raca: "",
  classe: "",

  nivel: 1,
  experiencia: 0,

  vidaAtual: 100,
  vidaMaxima: 100,

  manaAtual: 50,
  manaMaxima: 50,

  ouro: 0,

  atributos: {
    forca: 5,
    destreza: 5,
    inteligencia: 5,
    constituicao: 5,
    fe: 5,
    sorte: 5
  },

  especializacao: "",

  ascensao: "",

  inventario: [],

  equipamentos: {
    arma: null,
    armadura: null,
    acessorio: null
  }
};

export default player;