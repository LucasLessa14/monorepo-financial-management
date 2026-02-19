# Monorepo Financial Management

Monorepo gerenciado com Turborepo para gerenciamento financeiro.

## Estrutura

```
.
├── apps/
│   ├── api/               # API Backend
│   ├── web/               # Aplicação Frontend (Web)
│   └── reports/           # Microsserviço de Relatórios
├── packages/
│   └── database/          # Pacote compartilhado de banco de dados com Prisma
├── docker-compose.yml     # Configuração Docker para PostgreSQL
├── package.json
├── turbo.json
└── CHANGELOG.md           # Histórico de mudanças
```

## Comandos Disponíveis

### Desenvolvimento

- `pnpm run build` - Build de todos os apps e packages
- `pnpm run dev` - Inicia modo desenvolvimento de todos os apps
- `pnpm run dev:api` - Inicia apenas a API
- `pnpm run dev:web` - Inicia apenas o frontend web
- `pnpm run dev:reports` - Inicia apenas o microsserviço de relatórios
- `pnpm run lint` - Executa lint em todos os projetos
- `pnpm run lint:fix` - Corrige problemas de lint automaticamente
- `pnpm run format` - Formata código com Prettier
- `pnpm run format:check` - Verifica formatação (sem modificar)
- `pnpm run type-check` - Verifica tipos TypeScript

### Instalação e Limpeza

- `pnpm install` - Instala todas as dependências do monorepo
- `pnpm run clean` - Limpeza completa (módulos + cache)
- `pnpm run reinstall` - Limpeza completa e reinstalação das dependências

### Banco de Dados

- `pnpm run db:generate` - Gera o cliente Prisma
- `pnpm run db:push` - Aplica mudanças do schema ao banco (desenvolvimento)
- `pnpm run db:migrate` - Cria uma nova migração
- `pnpm run db:migrate:deploy` - Aplica migrações (produção)
- `pnpm run db:studio` - Abre o Prisma Studio
- `pnpm run db:seed` - Executa o seed do banco de dados

### Testes de Conexão

- `pnpm run test:db:api` - Testa conexão com banco de dados na API
- `pnpm run test:db:reports` - Testa conexão com banco de dados no microsserviço de relatórios

## Setup Inicial

### 1. Instalar Dependências

```bash
pnpm install
```

### 2. Configurar Banco de Dados

1. Crie um arquivo `.env` na raiz do projeto com a seguinte variável:

```env
DATABASE_URL=postgresql://financial_user:financial_password@localhost:5430/financial_management
```

2. Inicie o PostgreSQL via Docker:

```bash
docker-compose up -d
```

### 3. Configurar Prisma

```bash
# Gerar o cliente Prisma
pnpm run db:generate

# Aplicar o schema ao banco de dados (desenvolvimento)
pnpm run db:push

# Ou aplicar migrações existentes
pnpm run db:migrate:deploy

# Popular o banco com dados iniciais (opcional)
pnpm run db:seed
```

Para mais informações sobre o package de banco de dados, consulte [packages/database/README.md](./packages/database/README.md).

## Padrões de Desenvolvimento

Este projeto segue padrões profissionais de desenvolvimento. Consulte o [CONTRIBUTING.md](./CONTRIBUTING.md) para detalhes completos.

### Resumo dos Padrões

- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/)
- **Branches**: GitHub Flow
- **Versionamento**: [Semantic Versioning](https://semver.org/)
- **Code Style**: ESLint + Prettier
- **Git Hooks**: Husky + lint-staged + commitlint

### Comandos de Qualidade

```bash
# Formatar código
pnpm run format

# Verificar formatação (sem modificar)
pnpm run format:check

# Executar lint
pnpm run lint

# Corrigir problemas de lint automaticamente
pnpm run lint:fix

# Verificar tipos TypeScript
pnpm run type-check
```

### Git Hooks Automáticos

- **pre-commit**: Executa lint-staged (lint + format nos arquivos staged)
- **commit-msg**: Valida formato das mensagens de commit (Conventional Commits)

## Versionamento

Consulte o [CHANGELOG.md](./CHANGELOG.md) para ver todas as mudanças e versões do projeto.
