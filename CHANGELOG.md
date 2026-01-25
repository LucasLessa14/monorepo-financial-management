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


