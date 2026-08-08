import classes from "./classes";
import { rolarAtributo } from "./dados";

function criarPersonagem(classeEscolhida, nome) {
  const classe = classes[classeEscolhida];

  if (!classe) {
    return "Classe não encontrada";
  }

  const atributos = {
    forca: 0,
    constituicao: 0,
    destreza: 0,
    inteligencia: 0,
    sabedoria: 0,
    percepcao: 0,
    carisma: 0
  };

  // Atributos principais usam o dado da classe.
  // Os demais usam d6.
  Object.keys(atributos).forEach((atributo) => {
    if (classe.atributosPrincipais.includes(atributo)) {
      atributos[atributo] = rolarAtributo(classe.dadoPrincipal);
    } else {
      atributos[atributo] = rolarAtributo("d6");
    }
  });

  // Calcula a vida
  const vida = classe.vidaBase + atributos.constituicao;

  // Calcula a mana usando o atributo definido pela classe
  const mana = classe.manaBase + atributos[classe.atributoMana];

  const personagem = {
    nome: nome,
    classe: classe.nome,
    atributos: atributos,
    vida: vida,
    mana: mana,
    habilidades: classe.habilidades
  };

  return personagem;
}

export default criarPersonagem;