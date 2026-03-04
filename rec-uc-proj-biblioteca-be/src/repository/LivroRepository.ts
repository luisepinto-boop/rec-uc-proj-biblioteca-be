import { Livro } from "../model/Livro";

export class LivroRepository {
    private livros: Livro[] = [];
    private idCounter: number = 1;

    listar(): Livro[] {
        return this.livros;
    }

    buscarPorId(id: number): Livro | undefined {
        return this.livros.find(l => l.id === id);
    }

    adicionar(livro: Omit<Livro, "id">): Livro {
        const novoLivro: Livro = {
            id: this.idCounter++,
            ...livro
        };

        this.livros.push(novoLivro);
        return novoLivro;
    }

    remover(id: number): boolean {
        const index = this.livros.findIndex(l => l.id === id);
        if (index === -1) return false;

        this.livros.splice(index, 1);
        return true;
    }
}