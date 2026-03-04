import { Request, Response } from "express";
import { LivroService } from "../service/LivroService";

export class LivroController {

    constructor(private service: LivroService) {}

    listar = (req: Request, res: Response) => {
        const livros = this.service.listarLivros();
        res.json(livros);
    };

    criar = (req: Request, res: Response) => {
        try {
            const livro = this.service.criarLivro(req.body);
            res.status(201).json(livro);
        } catch (error: any) {
            res.status(400).json({ erro: error.message });
        }
    };

    remover = (req: Request, res: Response) => {
        const id = Number(req.params.id);
        const removido = this.service.removerLivro(id);

        if (!removido) {
            return res.status(404).json({ erro: "Livro não encontrado" });
        }

        res.status(204).send();
    };
}