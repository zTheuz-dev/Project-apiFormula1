# 🏎️ API Fórmula 1

API REST com equipes e pilotos de Fórmula 1, feita com **Node.js, TypeScript e Fastify**.

> Projeto feito durante a formação Node.js da [DIO](https://www.dio.me), a partir do template [node-blue-boilerplate](https://github.com/felipeAguiarCode/node-blue-boilerplate) de Felipe Aguiar. Os dados são fixos e ilustrativos.

## O que pratiquei

- Criar rotas com **Fastify**, incluindo parâmetro na URL (`/drivers/:id`)
- Tipar os parâmetros da rota com TypeScript
- Liberar acesso de outras origens com **CORS** (`@fastify/cors`)
- Devolver `404` quando o recurso não existe

## Rotas

| Método | Rota | O que faz |
| ------ | ---- | --------- |
| GET | `/teams` | Lista as equipes |
| GET | `/drivers` | Lista os pilotos |
| GET | `/drivers/:id` | Busca um piloto pelo id (`404` se não existir) |

Exemplo:

```bash
curl http://localhost:3333/drivers/1
# {"driver":{"id":1,"name":"Max Verstappen","team":"Red Bull Racing"}}
```

## Como rodar

Pré-requisito: Node.js 20 ou mais recente.

```bash
npm install
cp .env.example .env   # define a porta (padrão 3333)
npm run start:dev
```

Outros scripts:

- `npm run start:watch`: reinicia o servidor a cada alteração
- `npm run start:dist`: gera o build em `dist/` e roda a versão compilada
