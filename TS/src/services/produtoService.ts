import type { Produto } from "../types/Produto.js";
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

    export function consultarProduto(id: number): string {
    const produto = buscarProdutoPorId(id);

    if (produto) {
        return produto.name;
    }

    return "Produto não encontrado";
    }

    type ResultadoOperacao =
    | { sucesso: true; produto: Produto }
    | { sucesso: false; mensagem: string };

    export function registrarEntrada(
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

    export function registrarSaida(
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

    export function listarProdutosComEstoqueBaixo(limite: number): Produto[] {
    return produtos.filter((produto) => produto.stock <= limite);
    }

    export function calcularValorTotalEstoque(): number {
    return produtos.reduce(
        (total, produto) => total + produto.price * produto.stock,
        0,
    );
    }
    interface ResumoEstoque {
    totalProdutos: number;
    totalUnidades: number;
    valorTotal: number;
    produtosSemEstoque: number;
    }

    export function gerarResumoEstoque(): ResumoEstoque {
    const totalProdutos = produtos.length;
    const totalUnidades = produtos.reduce(
        (total, produto) => total + produto.stock,
        0,
    );
    const valorTotal = calcularValorTotalEstoque();
    const produtosSemEstoque = produtos.filter(
        (produto) => produto.stock === 0,
    ).length;

    return {
        totalProdutos,
        totalUnidades,
        valorTotal,
        produtosSemEstoque,
    };
    }

    export function atualizarPrecoProduto(
    idProduto: number,
    novoPreco: number
    ): ResultadoOperacao {
    const produto = buscarProdutoPorId(idProduto);

    if (!produto) {
        return { sucesso: false, mensagem: "Produto não encontrado" };
    }

    if (novoPreco <= 0) {
        return { sucesso: false, mensagem: "Preço inválido" };
    }

    produto.price = novoPreco;

    return { sucesso: true, produto: produto };
    }

    export function buscarProdutosPorNome(nome: string): Produto[] {
    return produtos.filter((produto) =>
        produto.name.toLowerCase().includes(nome.toLowerCase()),
    );
    }

    export function ordenarProdutosPorPreco(ordem: "asc" | "desc"): Produto[] {
    const copia = [...produtos];
    return copia.sort((a, b) => {
        if (ordem === "asc") {
        return a.price - b.price;
        } else {
        return b.price - a.price;
        }
    });
    }
    export function listarProdutosPaginados(pagina: number, limite: number): Produto[] {
    const inicio = (pagina - 1) * limite;
    const fim = inicio + limite;
    return produtos.slice(inicio, fim);
    }
    export function buscarProdutosPorFaixaDePreco(precoMinimo: number, precoMaximo: number): Produto[] {
    const validacaoPreco = precoMinimo >= 0 && precoMaximo >= precoMinimo;
    if (!validacaoPreco) {
        return [];
    }
    return produtos.filter((produto) => produto.price >= precoMinimo && produto.price <= precoMaximo);
}