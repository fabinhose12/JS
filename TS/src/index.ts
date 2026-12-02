interface Produto {
  id: number;
  name: string;
  price: number;
  stock: number;
}

function criarProduto(
  id: number,
  name: string,
  price: number,
  stock: number,
): Produto {
  return {
    id,
    name,
    price,
    stock,
  };
}

const produto1 = criarProduto(1, "Produto A", 10.99, 100);
const produto2 = criarProduto(2, "Produto B", 15.49, 50);
const produtos: Produto[] = [produto1, produto2];

function consultarProduto(id: number): string {
  const produto = buscarProdutoPorId(id);

  if (produto) {
    return produto.name;
  }

  return "Produto não encontrado";
}

type ResultadoOperacao =
  | { sucesso: true; produto: Produto }
  | { sucesso: false; mensagem: string };

function registrarEntrada(
  idProduto: number,
  quantidade: number,
): ResultadoOperacao {
  const produto = buscarProdutoPorId(idProduto);

  if (!produto) {
    return { sucesso: false, mensagem: "Produto não encontrado" };
  }

  if (quantidade <= 0) {
    return {
      sucesso: false,
      mensagem: "Quantidade inválida",
    };
  }

  produto.stock += quantidade;

  return {
    sucesso: true,
    produto: produto,
  };
}

function registrarSaida(
  idProduto: number,
  quantidade: number,
): ResultadoOperacao {
  const produto = buscarProdutoPorId(idProduto);
  if (!produto) {
    return { sucesso: false, mensagem: "Produto não encontrado" };
  }
  if (quantidade <= 0) {
    return {
      sucesso: false,
      mensagem: "Quantidade inválida",
    };
  }
  if (produto.stock < quantidade) {
    return {
      sucesso: false,
      mensagem: "Estoque insuficiente",
    };
  }
  produto.stock -= quantidade;

  return {
    sucesso: true,
    produto: produto,
  };
}

function buscarProdutoPorId(id: number): Produto | undefined {
  return produtos.find((produto) => produto.id === id);
}

function listarProdutosComEstoqueBaixo(limite: number): Produto[] {
  return produtos.filter((produto) => produto.stock <= limite);
}

function calcularValorTotalEstoque(): number {
  return produtos.reduce((total, produto) => total + produto.price * produto.stock, 0);
}

interface ResumoEstoque {
  totalProdutos: number;
  totalUnidades: number;
  valorTotal: number;
  produtosSemEstoque: number;
}

function gerarResumoEstoque(): ResumoEstoque {
  const totalProdutos = produtos.length;
  const totalUnidades = produtos.reduce((total, produto) => total + produto.stock, 0);
  const valorTotal = calcularValorTotalEstoque();
  const produtosSemEstoque = produtos.filter((produto) => produto.stock === 0).length;

  return {
    totalProdutos,
    totalUnidades,
    valorTotal,
    produtosSemEstoque,
  };
}

console.log(consultarProduto(1)); // Output: Produto A
console.log(consultarProduto(3)); // Output: Produto não encontrado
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
console.log(calcularValorTotalEstoque())
console.log(gerarResumoEstoque());
