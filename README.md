# WECL

Aplicacao web da World Extreme Combat League. O projeto usa Node.js, Express, PostgreSQL e frontend estatico em HTML, CSS e JavaScript.

## Requisitos

- Node.js 22+
- Docker e Docker Compose
- npm

## Configuracao

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Valores padrao para desenvolvimento:

```env
PORT=3000
APP_BASE_URL=http://localhost:3000

DB_HOST=localhost
DB_PORT=5433
POSTGRES_HOST_PORT=5433
DB_USER=wecl
DB_PASSWORD=wecl_password
DB_NAME=wecl

JWT_SECRET=change_this_secret
```

Troque `JWT_SECRET` antes de usar fora do ambiente local.

## Rodando com Docker

Este e o caminho recomendado para desenvolvimento. Ele sobe a aplicacao Node e o PostgreSQL em containers:

```bash
docker compose up --build
```

Na primeira execucao, o servidor aplica as migrations do banco automaticamente.

A aplicacao fica disponivel em:

```txt
http://localhost:3000
```

O PostgreSQL roda em container e fica exposto no host em:

```txt
localhost:5433
```

Para parar:

```bash
docker compose down
```

Para apagar tambem os dados do banco local:

```bash
docker compose down -v
```

## Rodando localmente

Use este modo se quiser rodar o Node fora do Docker e manter apenas o PostgreSQL em container.

Suba apenas o banco:

```bash
docker compose up -d postgres
```

Instale as dependencias:

```bash
npm install
```

Execute as migrations:

```bash
npm run migrate
```

Inicie o servidor:

```bash
npm run dev
```

## Banco de dados

As migrations ficam em:

```txt
src/database/migrations
```

O runner de migrations e:

```txt
src/database/migrate.js
```

Para aplicar migrations manualmente:

```bash
npm run migrate
```

O projeto ainda nao usa ORM. O acesso ao banco fica nos models e as regras de negocio ficam nos services.

## Estrutura

```txt
server.js
src/
  app.js
  container.js
  config/
  controllers/
  database/
  middlewares/
  models/
  routes/
  services/
  utils/
public/
  assets/
  *.html
```

`server.js` fica na raiz porque e o entrypoint usado por npm, Docker e deploy.
