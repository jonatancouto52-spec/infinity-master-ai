import classes from "./classes";
import habilidades from "./habilidades";

function rolarDado(lados) {
  return Math.floor(Math.random() * lados) + 1;
}


function obterLadosDoDado(dado) {
  return Number(dado.replace("d", ""));
}


function criarPersonagem(nome, racaEscolhida, classeEscolhida) {

  const classe = classes[classeEscolhida];

  if (!classe) {
    throw new Error("Classe inexistente");
  }


  const atributos = {
    forca: 0,
    constituicao: 0,
    destreza: 0,
    inteligencia: 0,
    sabedoria: 0,
    percepcao: 0
  };


  const dadoPrincipal = obterLadosDoDado(classe.dadoPrincipal);


  Object.keys(atributos).forEach((atributo) => {

    if (classe.atributosPrincipais.includes(atributo)) {
      atributos[atributo] = rolarDado(dadoPrincipal);
    } else {
      atributos[atributo] = rolarDado(6);
    }

  });


  const vidaMaxima = classe.vidaBase + atributos.constituicao;
  const vidaAtual = vidaMaxima;
  
  const manaMaxima = classe.manaBase + atributos[classe.atributoMana];
  const manaAtual = manaMaxima;


  return {
    nome,
    raca: racaEscolhida,
    classe: classe.nome,

    nivel: 1,
    experiencia: 0,
    experienciaProximoNivel: 100,

    descricao: classe.descricao,
   
    atributos,
  
    vidaMaxima,
    vidaAtual,
  
    manaMaxima,
    manaAtual,
  
   habilidades: classe.habilidades.map((idHabilidade) => {
  return habilidades[idHabilidade];
})
  };
}


export default criarPersonagem;