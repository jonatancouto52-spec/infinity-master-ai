const classes = {
  guerreiro: {
    nome: "Guerreiro",
    dadoPrincipal: "d10",
    atributosPrincipais: ["forca", "constituicao"],
    descricao: "Especialista em combate corpo a corpo, usa força e resistência para dominar seus inimigos.",
    vidaBase: 12,
    manaBase: 10,
    atributoMana: "inteligencia",
    habilidades: [
  "golpePoderoso",
  "resistenciaFisica"
]
  },

  mago: {
    nome: "Mago",
    dadoPrincipal: "d8",
    atributosPrincipais: ["inteligencia", "sabedoria"],
    descricao: "Manipulador das forças arcanas, possui grande poder mágico.",
    vidaBase: 6,
    manaBase: 40,
    atributoMana: "inteligencia",
    habilidades: [
  "conjuracao",
  "conhecimentoArcano"
]
  },

  ladino: {
    nome: "Ladino",
    dadoPrincipal: "d8",
    atributosPrincipais: ["destreza", "inteligencia"],
    descricao: "Especialista em furtividade, ataques rápidos e truques.",
    vidaBase: 8,
    manaBase: 20,
    atributoMana: "inteligencia",
    habilidades: [
  "ataqueFurtivo",
  "evasao"
]
  },

  clerigo: {
    nome: "Clérigo",
    dadoPrincipal: "d8",
    atributosPrincipais: ["sabedoria", "constituicao"],
    descricao: "Guerreiro sagrado capaz de curar aliados e enfrentar criaturas malignas.",
    vidaBase: 9,
    manaBase: 35,
    atributoMana:"sabedoria",
    habilidades: [
  "curaDivina",
  "protecaoSagrada"
]
  },

  barbaro: {
    nome: "Bárbaro",
    dadoPrincipal: "d12",
    atributosPrincipais: ["forca", "constituicao"],
    descricao: "Combatente selvagem que usa sua fúria para causar grandes danos.",
    vidaBase: 14,
    manaBase: 15,
    atributoMana: "inteligencia",
    habilidades: [
  "furia",
  "golpeDevastador"
]
  },

  arqueiro: {
    nome: "Arqueiro",
    dadoPrincipal: "d10",
    atributosPrincipais: ["destreza", "percepcao"],
    descricao: "Especialista em ataques à distância e precisão.",
    vidaBase: 8,
    manaBase: 25,
    atributoMana: "inteligencia",
    habilidades: [
  "tiroPreciso",
  "disparoRapido"
]
  }
};

export default classes;