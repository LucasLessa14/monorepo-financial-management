# Monorepo Financial Management

Monorepo gerenciado com Turborepo para gerenciamento financeiro.

## Estrutura

```
.
├── apps/
│   └── (aplicações serão criadas aqui)
├── packages/
│   └── database/          # Pacote de banco de dados com Prisma
├── docker-compose.yml     # Configuração Docker para PostgreSQL
├── package.json
├── turbo.json
└── CHANGELOG.md           # Histórico de mudanças
```

## Comandos Disponíveis

- `npm run build` - Build de todos os apps e packages
- `npm run dev` - Inicia modo desenvolvimento
- `npm run lint` - Executa lint em todos os projetos
- `npm run format` - Formata código com Prettier

## Setup Inicial

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Banco de Dados

1. Copie o arquivo `.env.example` para `.env` na raiz do projeto
2. Ajuste as variáveis de ambiente conforme necessário
3. Inicie o PostgreSQL via Docker:

```bash
docker-compose up -d
```

### 3. Configurar Prisma

```bash
cd packages/database
npm run db:generate
npm run db:push
```

Para mais informações sobre o package de banco de dados, consulte [packages/database/README.md](./packages/database/README.md).

## Versionamento

Consulte o [CHANGELOG.md](./CHANGELOG.md) para ver todas as mudanças e versões do projeto.

