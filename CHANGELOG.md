# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [0.1.0] - 2024-XX-XX

### Adicionado

- **Database Package**: Implementação inicial do pacote de banco de dados com Prisma ORM
  - Schema Prisma com modelos: `Transaction`, `Category`, `PaymentMethod`
  - Modelo `Transaction` com campos:
    - `id`, `description`, `type` (INCOME | EXPENSE)
    - `amountEstimated` (valor planejado)
    - `amountReal` (valor efetivo)
    - `competenceDate` (data de competência)
    - `isRecurring` (flag de transação recorrente)
    - Relacionamentos com `Category` e `PaymentMethod`
  - Modelo `Category` com campos: `id`, `name`, `type` (INCOME | EXPENSE | BOTH), `color`, `icon`
  - Modelo `PaymentMethod` com campos: `id`, `name`
  - Scripts npm para gerenciamento do banco: `db:generate`, `db:push`, `db:migrate`, `db:studio`, `db:seed`

- **Infraestrutura Docker**: Configuração mínima com PostgreSQL
  - Docker Compose com serviço PostgreSQL 16 Alpine
  - Configuração de volumes para persistência de dados
  - Healthcheck configurado para garantir disponibilidade do banco

- **Documentação**:
  - Arquivo `.env.example` com variáveis de ambiente necessárias
  - README no package database com instruções de uso
  - CHANGELOG.md para versionamento e histórico de mudanças

### Técnico

- Configuração TypeScript para o package database
- Integração com workspace do monorepo (Turborepo)
- Estrutura preparada para migrações do Prisma

[0.1.0]: https://github.com/yourusername/monorepo-financial-management/releases/tag/v0.1.0

## [0.2.0] - 2025-01-25

### Adicionado

- **Setup inicial do Turborepo**: Configuração completa do monorepo com Turborepo 2.0
- **Package de banco de dados compartilhado** (`@financial-management/database`):
  - Migração do Prisma para package compartilhado
  - Carregamento automático de variáveis de ambiente da raiz do projeto
  - Exportação centralizada do Prisma Client configurado
- **Aplicações**:
  - `apps/api`: API Backend com conexão ao banco de dados
  - `apps/reports`: Microsserviço de relatórios
  - `apps/web`: Estrutura preparada para frontend
- **Scripts de desenvolvimento**:
  - `dev:api`, `dev:web`, `dev:reports`: Iniciar apps individualmente
  - `test:db:api`, `test:db:reports`, `test:db:all`: Testes de conexão com banco de dados
- **Scripts de limpeza e instalação**:
  - `clean:modules`: Remove todos os node_modules
  - `clean:cache`: Remove cache do Turbo e pnpm store
  - `clean`: Limpeza completa
  - `reinstall`: Limpa e reinstala dependências

### Alterado

- **Centralização de variáveis de ambiente**: Todas as variáveis agora ficam no `.env` da raiz
- **Turbo.json**: Atualizado de `pipeline` para `tasks` (compatível com Turborepo 2.0)

### Removido

- Arquivos `.env` dos apps (centralizados na raiz)
- Script `install:all` (redundante com `pnpm install`)
- Script shell `clean.sh` (substituído por scripts npm)

### Técnico

- Configuração de workspaces do pnpm
- Integração do Prisma Client com adapter PostgreSQL
- Pool de conexões configurado para melhor performance
- Graceful shutdown para conexões do banco de dados

[0.2.0]: https://github.com/yourusername/monorepo-financial-management/releases/tag/v0.2.0


