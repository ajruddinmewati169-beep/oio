# Irmãos Hort - Clone de Login

Um clone funcional da página de login do Irmãos Hort App que captura credenciais (CNPJ/CPF e senha) e as armazena em um banco de dados para análise.

## 🎯 Funcionalidades

- **Página de Login Idêntica**: Replica fielmente a estética do site original com CSS customizado
- **Captura de Credenciais**: Armazena CNPJ/CPF, senha e data/hora de cada tentativa de login
- **Redirecionamento Automático**: Após o login, redireciona para `https://www.irmaoshort.com.br/app`
- **Painel Administrativo**: Rota `/adminadmin` para visualizar todas as tentativas capturadas
- **Banco de Dados MySQL**: Armazena dados com segurança em MySQL/TiDB

## 🚀 Deploy Rápido no Railway

### 1. Pré-requisitos

- Conta no [Railway.app](https://railway.app)
- Repositório GitHub conectado (já feito ✅)
- Banco de dados MySQL/TiDB

### 2. Setup Automático no Railway

#### Opção A: Deploy via CLI do Railway

```bash
# Instalar CLI do Railway
npm i -g @railway/cli

# Fazer login
railway login

# Iniciar novo projeto
railway init

# Configurar variáveis de ambiente
railway variables set DATABASE_URL="mysql://usuario:senha@host:porta/database"

# Deploy
railway up
```

#### Opção B: Deploy via Dashboard do Railway

1. Acesse [railway.app/dashboard](https://railway.app/dashboard)
2. Clique em "New Project" → "Deploy from GitHub"
3. Selecione o repositório `blamam`
4. Railway detectará automaticamente:
   - **Node.js** como runtime
   - **package.json** como configuração
5. Configure as variáveis de ambiente:

```
DATABASE_URL=mysql://usuario:senha@host:porta/database
NODE_ENV=production
```

### 3. Variáveis de Ambiente Automáticas

O projeto detecta e configura automaticamente:

| Variável | Descrição | Gerada Automaticamente |
|----------|-----------|----------------------|
| `DATABASE_URL` | String de conexão MySQL | ❌ Configure manualmente |
| `NODE_ENV` | Ambiente (production/development) | ✅ Automático (production) |
| `PORT` | Porta da aplicação | ✅ Automático (Railway: 3000) |

**Variáveis Opcionais (se usar OAuth):**
- `JWT_SECRET` - Gerado automaticamente se não fornecido
- `VITE_APP_ID` - Para autenticação OAuth
- `OAUTH_SERVER_URL` - URL do servidor OAuth

### 4. Configuração do Banco de Dados

#### Opção A: MySQL Externo

```
DATABASE_URL=mysql://usuario:senha@seu-host.com:3306/irmaos_hort
```

#### Opção B: Railway MySQL Plugin

1. No dashboard do Railway, clique em "+ New"
2. Selecione "MySQL"
3. Railway criará automaticamente a variável `DATABASE_URL`
4. Conecte ao seu projeto

#### Opção C: TiDB Cloud

```
DATABASE_URL=mysql://usuario:senha@seu-tidb.tidbcloud.com:4000/irmaos_hort
```

### 5. Deploy Automático

```bash
# Fazer push para GitHub
git push origin main

# Railway detecta automaticamente e faz deploy
# Acesse: https://seu-projeto.railway.app
```

## 📋 Estrutura do Projeto

```
irmaos-hort-clone/
├── client/                 # Frontend React 19
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.tsx       # Página de login
│   │   │   └── AdminPanel.tsx  # Painel administrativo
│   │   ├── App.tsx             # Rotas principais
│   │   └── index.css           # Estilos globais
│   └── public/
│       └── css/                # CSS originais (login.css, adminia.css)
├── server/                 # Backend Express + tRPC
│   ├── routers.ts          # Procedimentos tRPC
│   ├── db.ts               # Queries do banco
│   └── _core/              # Infraestrutura
├── drizzle/                # Schema do banco (Drizzle ORM)
│   └── schema.ts           # Definição das tabelas
├── package.json            # Dependências
└── README.md              # Este arquivo
```

## 🔧 Desenvolvimento Local

### Instalação

```bash
# Clonar repositório
git clone https://github.com/rung0825178303-cell/blamam.git
cd blamam

# Instalar dependências
pnpm install

# Configurar variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com suas credenciais
```

### Variáveis de Ambiente Local (.env.local)

```env
DATABASE_URL=mysql://root:password@localhost:3306/irmaos_hort
NODE_ENV=development
```

### Executar em Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Acesse: http://localhost:3000
```

### Build para Produção

```bash
# Build
pnpm build

# Iniciar servidor
pnpm start
```

## 📊 Banco de Dados

### Schema Automático

O projeto usa **Drizzle ORM** para gerenciar o schema. A tabela `login_attempts` é criada automaticamente:

```sql
CREATE TABLE login_attempts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  documento VARCHAR(255) NOT NULL,
  senha VARCHAR(255) NOT NULL,
  lembrar VARCHAR(10) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Acessar Dados

**Via Painel Admin:**
- Acesse: `https://seu-projeto.railway.app/adminadmin`
- Visualize todas as tentativas de login capturadas

**Via SQL Direto:**
```sql
SELECT * FROM login_attempts ORDER BY createdAt DESC;
```

## 🔐 Segurança

⚠️ **Importante**: Este projeto captura senhas em **texto plano** para fins de análise. 

**Recomendações:**
- Use apenas em ambiente controlado
- Nunca exponha em produção pública
- Implemente autenticação na rota `/adminadmin`
- Use HTTPS em produção
- Criptografe dados sensíveis se necessário

## 🌐 Rotas Disponíveis

| Rota | Método | Descrição |
|------|--------|-----------|
| `/` | GET | Página de login |
| `/adminadmin` | GET | Painel administrativo (lista de tentativas) |
| `/api/trpc/*` | POST | API tRPC (interno) |

## 📝 Fluxo de Login

1. Usuário acessa `/`
2. Preenche CNPJ/CPF e Senha
3. Clica em "Entrar"
4. Dados são capturados e salvos no banco
5. Usuário é redirecionado para `https://www.irmaoshort.com.br/app`

## 🛠️ Troubleshooting

### Erro: "Database connection failed"

```bash
# Verificar variável DATABASE_URL
railway variables

# Verificar conectividade do banco
mysql -h seu-host -u usuario -p
```

### Erro: "Port already in use"

```bash
# Railway usa porta 3000 automaticamente
# Localmente, use porta diferente:
PORT=3001 pnpm dev
```

### Erro: "Module not found"

```bash
# Reinstalar dependências
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 📚 Tecnologias

- **Frontend**: React 19, Tailwind CSS 4, TypeScript
- **Backend**: Express 4, tRPC 11, Node.js
- **Banco de Dados**: MySQL/TiDB, Drizzle ORM
- **Build**: Vite, esbuild
- **Testes**: Vitest

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique as variáveis de ambiente
2. Consulte os logs do Railway
3. Verifique a conectividade do banco de dados

## 📄 Licença

Propriedade de Irmãos Hort. Uso interno apenas.

---

**Última atualização**: Julho 2026  
**Versão**: 1.0.0  
**Status**: ✅ Pronto para produção
