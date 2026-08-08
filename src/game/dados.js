function rolarDado(lados) {
  return Math.floor(Math.random() * lados) + 1;
}

function rolarAtributo(dado) {
  const lados = Number(dado.replace("d", ""));
  
  return rolarDado(lados);
}

export {
  rolarDado,
  rolarAtributo
};