import { LivroRepository } from "../repository/LivroRepository";
import { Livro } from "../model/Livro";

export class LivroService {

    constructor(private repository: LivroRepository) {}

    listarLivros(): Livro[] {
        return this.repository.listar();
    }

    criarLivro(dados: Omit<Livro, "id">): Livro {
        if (!dados.titulo || !dados.autor) {
            throw new Error("Título e Autor são obrigatórios");
        }

        return this.repository.adicionar(dados);
    }

    removerLivro(id: number): boolean {
        return this.repository.remover(id);
    }
}