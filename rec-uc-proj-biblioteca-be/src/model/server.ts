import express from "express";
import cors from "cors";
import { LivroRepository } from "./repository/LivroRepository";
import { LivroService } from "./service/LivroService";
import { LivroController } from "./controller/LivroController";

const app = express();

app.use(cors());
app.use(express.json());

const repository = new LivroRepository();
const service = new LivroService(repository);
const controller = new LivroController(service);

app.get("/livros", controller.listar);
app.post("/livros", controller.criar);
app.delete("/livros/:id", controller.remover);

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});