import {
  consultarProduto,
  registrarEntrada,
  registrarSaida,
  listarProdutosComEstoqueBaixo,
  calcularValorTotalEstoque,
  gerarResumoEstoque,
  atualizarPrecoProduto,
  buscarProdutosPorNome,
  ordenarProdutosPorPreco,
  listarProdutosPaginados,
  buscarProdutosPorFaixaDePreco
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

console.log(atualizarPrecoProduto(1, 25.9));
console.log(atualizarPrecoProduto(99, 25.9));
console.log(atualizarPrecoProduto(1, 0));
console.log(atualizarPrecoProduto(1, -10));

console.log(buscarProdutosPorNome("Produto"));
console.log(buscarProdutosPorNome("produto a"));
console.log(buscarProdutosPorNome("B"));
console.log(buscarProdutosPorNome("inexistente"));
console.log(buscarProdutosPorNome(""));

console.log(ordenarProdutosPorPreco("asc"));
console.log(ordenarProdutosPorPreco("desc"));

console.log(listarProdutosPaginados(3, 1));
console.log(listarProdutosPaginados(1, 2));
console.log(listarProdutosPaginados(0, 1));
console.log(listarProdutosPaginados(1, 0));

console.log(buscarProdutosPorFaixaDePreco(10, 20));
console.log(buscarProdutosPorFaixaDePreco(10, 30));
console.log(buscarProdutosPorFaixaDePreco(25, 30));
console.log(buscarProdutosPorFaixaDePreco(30, 50));
console.log(buscarProdutosPorFaixaDePreco(-1, 20));
console.log(buscarProdutosPorFaixaDePreco(30, 10));
console.log(buscarProdutosPorFaixaDePreco(15.49, 15.49));