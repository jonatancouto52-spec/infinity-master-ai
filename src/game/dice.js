function rolarDado(lados) {
return Math.floor(Math.random() * lados) + 1;
}

function rolarDados(quantidade, lados) {
let total = 0;

for (let i = 0; i < quantidade; i++) {
total += rolarDado(lados);
}

return total;
}

function rolarExpressao(expressao) {
const partes = expressao.toLowerCase().split("d");

const quantidade = parseInt(partes[0]) || 1;
const lados = parseInt(partes[1]);

return rolarDados(quantidade, lados);
}

export {
rolarDado,
rolarDados,
rolarExpressao
};
