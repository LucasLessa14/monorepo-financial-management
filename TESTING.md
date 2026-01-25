# Guia de Testes

Este documento explica como testar as conexões com banco de dados e os scripts do monorepo.

## Pré-requisitos

1. Docker e Docker Compose instalados
2. Node.js e pnpm instalados
3. Arquivo `.env` configurado na raiz do projeto

## Passo a Passo para Testar

### 1. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

O arquivo `.env` deve conter:

```env
DATABASE_URL=postgresql://financial_user:financial_password@localhost:5430/financial_management
```

### 2. Instalar Dependências

```bash
pnpm install
# ou
pnpm run install:all
```

### 3. Iniciar o Banco de Dados

```bash
docker-compose up -d
```

Verifique se o container está rodando:

```bash
docker ps | grep financial-management-postgres
```

### 4. Gerar o Cliente Prisma

```bash
pnpm run db:generate
```

### 5. Aplicar o Schema ao Banco de Dados

**Opção A - Desenvolvimento (db:push):**
```bash
pnpm run db:push
```

**Opção B - Produção (migrações):**
```bash
pnpm run db:migrate:deploy
```

### 6. Popular o Banco com Dados Iniciais (Opcional)

```bash
pnpm run db:seed
```

### 7. Testar Conexões com Banco de Dados

#### Testar API:
```bash
pnpm run test:db:api
```

**Resultado esperado:**
```
🔌 Testando conexão com o banco de dados...
✅ Conexão com o banco de dados estabelecida com sucesso!
Resultado do teste: [ { test: 1n } ]
📊 Tabelas encontradas no banco: 3
```

#### Testar Microsserviço de Relatórios:
```bash
pnpm run test:db:reports
```

**Resultado esperado:**
```
🔌 Testando conexão com o banco de dados...
✅ Conexão com o banco de dados estabelecida com sucesso!
Resultado do teste: [ { test: 1n } ]
📊 Tabelas encontradas no banco: 3
```

### 8. Testar Scripts de Desenvolvimento

#### Iniciar apenas a API:
```bash
pnpm run dev:api
```

#### Iniciar apenas o Microsserviço de Relatórios:
```bash
pnpm run dev:reports
```

#### Iniciar todos os apps:
```bash
pnpm run dev
```

### 9. Testar Scripts de Limpeza

#### Limpar apenas cache:
```bash
pnpm run clean:cache
```

#### Limpeza completa (remove node_modules e cache):
```bash
pnpm run clean
```

⚠️ **Atenção:** O comando `clean` remove todos os `node_modules`. Após executar, você precisará rodar `pnpm install` novamente.

## Troubleshooting

### Erro: "DATABASE_URL não está definida"
- Verifique se o arquivo `.env` existe na raiz do projeto
- Verifique se a variável `DATABASE_URL` está definida corretamente

### Erro: "Connection refused" ou "ECONNREFUSED"
- Verifique se o container do PostgreSQL está rodando: `docker ps`
- Verifique se a porta está correta (padrão: 5430)
- Tente reiniciar o container: `docker-compose restart`

### Erro: "Prisma Client has not been generated"
- Execute: `pnpm run db:generate`

### Erro: "Table does not exist"
- Execute: `pnpm run db:push` ou `pnpm run db:migrate:deploy`

## Verificar Status do Banco de Dados

### Abrir Prisma Studio (Interface Visual):
```bash
pnpm run db:studio
```

Isso abrirá uma interface web em `http://localhost:5555` onde você pode visualizar e editar os dados.

### Conectar via psql:
```bash
docker exec -it financial-management-postgres psql -U financial_user -d financial_management
```

## Testes Rápidos

Para um teste rápido completo, execute em sequência:

```bash
# 1. Instalar dependências
pnpm install

# 2. Iniciar banco
docker-compose up -d

# 3. Gerar Prisma
pnpm run db:generate

# 4. Aplicar schema
pnpm run db:push

# 5. Popular dados
pnpm run db:seed

# 6. Testar conexões
pnpm run test:db:api
pnpm run test:db:reports
```

Se todos os testes passarem, você verá mensagens de sucesso ✅ em ambos os comandos.

