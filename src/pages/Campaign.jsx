import { useState } from "react";
import criarPersonagem from "../game/criadorPersonagem";
import habilidades from "../game/habilidades";
import { rolarExpressao } from "../game/dice";

function Campaign({ Voltar }) {
const [nome, setNome] = useState("");
const [raca, setRaca] = useState("");
const [classe, setClasse] = useState("");
const [personagem, setPersonagem] = useState(null);
const [resultadoRolagem, setResultadoRolagem] = useState(null);

function iniciarAventura() {
if (!nome || !raca || !classe) {
alert("Preencha nome, raça e classe.");
return;
}


const novoPersonagem = criarPersonagem(classe, nome);

novoPersonagem.raca = raca;

setPersonagem(novoPersonagem);

console.log("Personagem criado:", novoPersonagem);


}

function encontrarHabilidade(habilidade) {
// Caso o personagem guarde a chave da habilidade
if (habilidades[habilidade]) {
return habilidades[habilidade];
}


// Caso o personagem guarde o nome da habilidade
const habilidadeEncontrada = Object.values(habilidades).find(
  (item) => item.nome === habilidade
);

return habilidadeEncontrada || null;

}
function usarHabilidade(habilidade) {
  const dadosHabilidade = encontrarHabilidade(habilidade);

  if (!dadosHabilidade) {
    return;
  }

  const custoMana = dadosHabilidade.custoMana || 0;

  if (personagem.mana < custoMana) {
    alert("Mana insuficiente para usar esta habilidade.");
    return;
  }

  let resultado = 0;
  let tipoResultado = "Efeito";

  if (dadosHabilidade.dano) {
    resultado = rolarExpressao(dadosHabilidade.dano);
    tipoResultado = "Dano";
  }

  if (dadosHabilidade.cura) {
    resultado = rolarExpressao(dadosHabilidade.cura);
    tipoResultado = "Cura";
  }

  if (dadosHabilidade.atributo) {
    const bonusAtributo =
      personagem.atributos[dadosHabilidade.atributo] || 0;

    resultado += bonusAtributo;
  }

  setPersonagem({
    ...personagem,
    mana: personagem.mana - custoMana
  });

  setResultadoRolagem({
    nome: dadosHabilidade.nome,
    tipo: tipoResultado,
    valor: resultado,
    dado: dadosHabilidade.dano || dadosHabilidade.cura || null,
    atributo: dadosHabilidade.atributo || null,
    custoMana: custoMana
  });
}

return ( <div> <h1>INFINITY MASTER AI</h1>


  <h2>Nova Campanha</h2>

  <p>Prepare-se para iniciar sua aventura.</p>

  <input
    type="text"
    placeholder="Nome do personagem"
    value={nome}
    onChange={(e) => setNome(e.target.value)}
  />

  <br />
  <br />

  <select
    value={raca}
    onChange={(e) => setRaca(e.target.value)}
  >
    <option value="">Escolha sua raça</option>
    <option value="Humano">Humano</option>
    <option value="Elfo">Elfo</option>
    <option value="Anão">Anão</option>
    <option value="Orc">Orc</option>
  </select>

  <br />
  <br />

  <select
    value={classe}
    onChange={(e) => setClasse(e.target.value)}
  >
    <option value="">Escolha sua classe</option>
    <option value="guerreiro">Guerreiro</option>
    <option value="mago">Mago</option>
    <option value="ladino">Ladino</option>
    <option value="clerigo">Clérigo</option>
    <option value="barbaro">Bárbaro</option>
    <option value="arqueiro">Arqueiro</option>
  </select>

  <br />
  <br />

  <button onClick={iniciarAventura}>
    Iniciar Aventura
  </button>

  <br />
  <br />

  {personagem && (
    <div>
      <h2>Ficha do Personagem</h2>

      <p>
        <strong>Nome:</strong> {personagem.nome}
      </p>

      <p>
        <strong>Raça:</strong> {personagem.raca}
      </p>

      <p>
        <strong>Classe:</strong> {personagem.classe}
      </p>

      <h3>Atributos</h3>

      <p>Força: {personagem.atributos.forca}</p>
      <p>Constituição: {personagem.atributos.constituicao}</p>
      <p>Destreza: {personagem.atributos.destreza}</p>
      <p>Inteligência: {personagem.atributos.inteligencia}</p>
      <p>Sabedoria: {personagem.atributos.sabedoria}</p>
      <p>Percepção: {personagem.atributos.percepcao}</p>
      <p>Carisma: {personagem.atributos.carisma}</p>

      <h3>Status</h3>

      <p>Vida: {personagem.vida}</p>
      <p>Mana: {personagem.mana}</p>

      <h3>Habilidades</h3>

      {personagem.habilidades.map((habilidade, index) => {
        const dadosHabilidade = encontrarHabilidade(habilidade);

        return (
          <div key={index}>
            <h4>
              {dadosHabilidade
                ? dadosHabilidade.nome
                : habilidade}
            </h4>

            {dadosHabilidade && (
              <>
                <p>
                  <strong>Tipo:</strong>{" "}
                  {dadosHabilidade.tipo}
                </p>

                <p>
                  <strong>Custo de Mana:</strong>{" "}
                  {dadosHabilidade.custoMana}
                </p>

                {dadosHabilidade.dano && (
                  <p>
                    <strong>Dano:</strong>{" "}
                    {dadosHabilidade.dano}
                  </p>
                )}

                {dadosHabilidade.cura && (
                  <p>
                    <strong>Cura:</strong>{" "}
                    {dadosHabilidade.cura}
                  </p>
                )}

                {dadosHabilidade.atributo && (
                  <p>
                    <strong>Atributo:</strong>{" "}
                    {dadosHabilidade.atributo}
                  </p>
                )}

                {dadosHabilidade.efeito && (
                  <p>
                    <strong>Efeito:</strong>{" "}
                    {dadosHabilidade.efeito}
                  </p>
                )}
                {(dadosHabilidade.dano || dadosHabilidade.cura) && (
  <button onClick={() => usarHabilidade(habilidade)}>
    Usar Habilidade
  </button>
)}
              </>
            )}

            <hr />
          </div>
        );
      })}
{resultadoRolagem && (
  <div>
    <h3>Resultado da Rolagem</h3>

    <p>
      <strong>{resultadoRolagem.nome}</strong>
    </p>

    <p>
  {resultadoRolagem.tipo}:{" "}
  {resultadoRolagem.dado
    ? resultadoRolagem.valor -
      (resultadoRolagem.atributo
        ? personagem.atributos[resultadoRolagem.atributo] || 0
        : 0)
    : ""}
  {resultadoRolagem.atributo &&
    ` + ${resultadoRolagem.atributo}: ${
      personagem.atributos[resultadoRolagem.atributo] || 0
    }`}
  {resultadoRolagem.dado ? " = " : ""}
  {resultadoRolagem.valor}
</p>


    {resultadoRolagem.dado && (
      <p>
        Rolagem: {resultadoRolagem.dado}
      </p>
    )}
  </div>
)}
      <h3>Sua aventura começa...</h3>
    </div>
  )}

  <br />

  <button onClick={Voltar}>
    Voltar
  </button>
</div>

);
}

export default Campaign;
