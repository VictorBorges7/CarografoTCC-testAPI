import express from "express";
import cors from "cors";
import { faker } from "@faker-js/faker";

const app = express();
app.use(cors());

// Função para gerar um aluno falso
function gerarAluno() {
    return {
        nome: faker.person.fullName(),
        turma: `Turma ${faker.number.int({ min: 1, max: 5 })}${faker.string.alpha({ length: 1 }).toUpperCase()}`,
        matricula: faker.string.numeric(8),
        foto: faker.image.avatar() // URL de avatar falso
    };
}

// Rota para listar alunos
app.get("/alunos", (req, res) => {
    const quantidade = parseInt(req.query.qtd) || 10;
    const alunos = Array.from({ length: quantidade }, gerarAluno);
    res.json(alunos);
});

// Rodar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
