# Guia do Husky - Entendendo Git Hooks

## O que é Husky?

**Husky** é uma ferramenta que permite executar scripts automaticamente em momentos específicos do fluxo Git (antes de commit, antes de push, etc). Esses momentos são chamados de **Git Hooks**.

### Analogia Simples

Imagine que você tem um **porteiro automático** que verifica algumas coisas antes de você entrar no prédio:

- Verifica se você está usando máscara ✅
- Verifica se você tem autorização ✅
- Se algo estiver errado, ele te impede de entrar ❌

O Husky faz algo similar, mas para seus commits:

- Verifica se o código está formatado ✅
- Verifica se não tem erros de lint ✅
- Verifica se a mensagem de commit está no formato correto ✅
- Se algo estiver errado, ele impede o commit ❌

## Como Funciona?

### 1. Git Hooks (Hooks do Git)

O Git tem pontos de "gancho" (hooks) onde você pode executar scripts:

- **pre-commit**: Antes do commit ser criado
- **commit-msg**: Quando a mensagem de commit é escrita
- **pre-push**: Antes de fazer push
- E outros...

### 2. O que o Husky Faz?

O Husky **instala e gerencia** esses hooks automaticamente. Sem Husky, você teria que:

1. Criar scripts manualmente em `.git/hooks/`
2. Torná-los executáveis
3. Gerenciar manualmente

Com Husky, você apenas cria arquivos em `.husky/` e ele cuida do resto!

## O que Foi Configurado no Projeto?

### Hook 1: `pre-commit` (Antes do Commit)

**Arquivo:** `.husky/pre-commit`

**O que faz:**

```bash
pnpm lint-staged
```

**Fluxo:**

1. Você faz `git add .` e `git commit -m "mensagem"`
2. **ANTES** do commit ser criado, o hook executa
3. O `lint-staged` roda apenas nos arquivos que você modificou
4. Para cada arquivo modificado:
   - Se for `.ts` ou `.tsx`: executa `eslint --fix` e `prettier --write`
   - Se for `.json` ou `.md`: executa `prettier --write`
5. Se tudo passar ✅ → commit é criado
6. Se algo falhar ❌ → commit é **bloqueado** e você precisa corrigir

**Exemplo Prático:**

```bash
# Você modifica um arquivo TypeScript
echo "const x=1" > test.ts
git add test.ts
git commit -m "feat: add test"

# O que acontece:
# 1. Husky intercepta o commit
# 2. lint-staged executa eslint e prettier no test.ts
# 3. Arquivo é formatado: "const x = 1;"
# 4. Arquivo formatado é adicionado automaticamente
# 5. Commit é criado com o arquivo já formatado ✅
```

**Benefício:** Você nunca commita código mal formatado!

### Hook 2: `commit-msg` (Validação da Mensagem)

**Arquivo:** `.husky/commit-msg`

**O que faz:**

```bash
pnpm commitlint --edit "$1"
```

**Fluxo:**

1. Você faz `git commit -m "sua mensagem"`
2. **ANTES** do commit ser criado, o hook valida a mensagem
3. O `commitlint` verifica se a mensagem segue o padrão Conventional Commits
4. Se estiver correto ✅ → commit é criado
5. Se estiver errado ❌ → commit é **bloqueado** e mostra o erro

**Exemplos:**

```bash
# ✅ CORRETO
git commit -m "feat(api): add user authentication"
git commit -m "fix(database): resolve connection pool issue"
git commit -m "docs: update README"

# ❌ ERRADO (será bloqueado)
git commit -m "fix bug"           # Falta escopo
git commit -m "FEAT: add feature" # Tipo em maiúscula
git commit -m "fix: "             # Subject vazio
```

**Benefício:** Todas as mensagens de commit seguem o mesmo padrão!

## Configurações Relacionadas

### lint-staged

**Arquivo:** `.lintstagedrc.json`

Define **o que executar** em cada tipo de arquivo:

```json
{
  "*.{ts,tsx}": [
    "eslint --fix", // Corrige erros de lint
    "prettier --write" // Formata o código
  ],
  "*.{json,md}": [
    "prettier --write" // Apenas formata
  ]
}
```

**Por que apenas arquivos modificados?**

- Mais rápido (não processa todo o projeto)
- Apenas valida o que você está commitando

### commitlint

**Arquivo:** `.commitlintrc.json`

Define **as regras** para mensagens de commit:

```json
{
  "rules": {
    "type-enum": [2, "always", ["feat", "fix", "docs", ...]],  // Tipos permitidos
    "scope-enum": [2, "always", ["api", "web", ...]],         // Escopos permitidos
    "subject-case": [2, "never", ["upper-case"]]              // Não pode ser MAIÚSCULA
  }
}
```

## Fluxo Completo de um Commit

Vamos ver o que acontece quando você faz um commit:

```bash
git add src/api.ts
git commit -m "feat(api): add new endpoint"
```

**Passo a passo:**

1. **Git recebe o comando** `git commit`
2. **Husky intercepta** e executa os hooks
3. **Hook pre-commit executa:**
   - `lint-staged` processa `src/api.ts`
   - `eslint --fix` corrige problemas de lint
   - `prettier --write` formata o código
   - Se houver erros não corrigíveis → **BLOQUEIA** o commit
4. **Hook commit-msg executa:**
   - `commitlint` valida a mensagem "feat(api): add new endpoint"
   - Verifica se tem tipo (`feat`) ✅
   - Verifica se tem escopo (`api`) ✅
   - Verifica se o formato está correto ✅
   - Se estiver errado → **BLOQUEIA** o commit
5. **Se tudo passar:** Commit é criado ✅
6. **Se algo falhar:** Commit é bloqueado e você vê o erro ❌

## Como Funciona Tecnicamente?

### Instalação Automática

No `package.json`:

```json
{
  "scripts": {
    "prepare": "husky install"
  }
}
```

Quando você roda `pnpm install`, o script `prepare` executa automaticamente e:

1. Cria a estrutura `.husky/`
2. Instala os hooks no Git
3. Torna os scripts executáveis

### Estrutura de Arquivos

```
.husky/
├── _/
│   └── husky.sh          # Script base do Husky
├── pre-commit            # Hook executado antes do commit
└── commit-msg            # Hook executado ao validar mensagem
```

### Como o Git Usa os Hooks?

O Husky cria links simbólicos em `.git/hooks/` que apontam para os scripts em `.husky/`:

```
.git/hooks/
├── pre-commit -> .husky/pre-commit
└── commit-msg -> .husky/commit-msg
```

Quando você faz `git commit`, o Git procura por hooks em `.git/hooks/` e os executa automaticamente.

## Vantagens

### ✅ Automatização

- Não precisa lembrar de rodar `prettier` ou `eslint` manualmente
- Código sempre formatado antes de commitar

### ✅ Consistência

- Todos os commits seguem o mesmo padrão
- Mensagens de commit padronizadas

### ✅ Qualidade

- Erros são detectados antes do commit
- Código mal formatado não entra no repositório

### ✅ Colaboração

- Todos os desenvolvedores seguem os mesmos padrões
- Histórico do Git mais limpo e organizado

## Desabilitar Temporariamente

Se precisar fazer um commit sem passar pelos hooks (não recomendado):

```bash
# Pular todos os hooks
git commit --no-verify -m "mensagem"

# Ou usar a flag -n
git commit -n -m "mensagem"
```

⚠️ **Use com cuidado!** Isso pode comprometer a qualidade do código.

## Resumo

**Husky = Porteiro Automático do Git**

- **pre-commit**: Formata e valida código antes de commitar
- **commit-msg**: Valida formato da mensagem de commit
- **Automatização**: Tudo acontece automaticamente
- **Qualidade**: Garante que apenas código bom seja commitado

**Resultado:** Código sempre formatado e commits sempre padronizados! 🎉
