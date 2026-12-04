import {
  consultarProduto,
  registrarEntrada,
  registrarSaida,
  listarProdutosComEstoqueBaixo,
  calcularValorTotalEstoque,
  gerarResumoEstoque,
  atualizarPrecoProduto,
} from "./services/produtoService.js";

console.log(consultarProduto(1));
console.log(consultarProduto(3));

console.log(registrarEntrada(1, 20));
console.log(registrarEntrada(2, 10));
console.log(registrarEntrada(1, 0));
console.log(registrarEntrada(1, -5));
console.log(registrarEntrada(99, 10));

console.log(registrarSaida(1, 10));
console.log(registrarSaida(2, 60));
console.log(registrarSaida(1, 0));
console.log(registrarSaida(1, -5));
console.log(registrarSaida(99, 10));

console.log(listarProdutosComEstoqueBaixo(10));
console.log(listarProdutosComEstoqueBaixo(50));
console.log(listarProdutosComEstoqueBaixo(100));

console.log(calcularValorTotalEstoque());
console.log(gerarResumoEstoque());

atualizarPrecoProduto(1, 25.9);
atualizarPrecoProduto(99, 25.9);
atualizarPrecoProduto(1, 0);
atualizarPrecoProduto(1, -10);

console.log(atualizarPrecoProduto(1, 25.90));
console.log(atualizarPrecoProduto(99, 25.90));
console.log(atualizarPrecoProduto(1, 0));
console.log(atualizarPrecoProduto(1, -10));