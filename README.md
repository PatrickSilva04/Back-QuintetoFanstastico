# Back-end — Cartão Transporte (TCC)

API REST do projeto de conclusão de curso de cartão transporte. Este é o
**back-end**; o front-end fica no repositório
[Crud-TCC](https://github.com/PatrickSilva04/Crud-TCC).

## Tecnologias

- Node.js + Express
- TypeScript
- Prisma + SQLite
- CORS

## O que a API oferece

- Usuários: cadastro, login e gerenciamento (CRUD)
- Cartão transporte do usuário
- Recarga do cartão
- Histórico de pagamentos/uso
- Linhas de ônibus de Curitiba

Modelos no banco (Prisma): `Usuario`, `Cartao`, `Recarga`,
`HistoricoPagamento` e `LinhaOnibus`.

## Como rodar

Pré-requisitos: Node.js instalado.

```bash
git clone https://github.com/PatrickSilva04/Back-QuintetoFanstastico.git
cd Back-QuintetoFanstastico
npm install
npx prisma migrate dev
npm run dev
```

A API sobe em `http://localhost:9090`, que é o endereço que o front-end
([Crud-TCC](https://github.com/PatrickSilva04/Crud-TCC)) espera.

> Configure a variável `DATABASE_URL` no arquivo `.env` apontando para o
> banco SQLite, conforme o `prisma/schema.prisma`.

## Autor

Patrick Ferreira da Silva — [GitHub](https://github.com/PatrickSilva04) ·
[LinkedIn](https://www.linkedin.com/in/patrick-silva-a04a55155)
