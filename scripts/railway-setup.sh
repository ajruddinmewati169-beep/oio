#!/bin/bash

# Script de Setup Automático para Railway
# Este script é executado automaticamente pelo Railway ao fazer deploy

echo "🚀 Iniciando setup automático do Irmãos Hort Clone..."

# 1. Instalar dependências
echo "📦 Instalando dependências..."
npm install

# 2. Build da aplicação
echo "🔨 Compilando aplicação..."
npm run build

# 3. Verificar variáveis de ambiente
echo "✅ Verificando variáveis de ambiente..."

if [ -z "$DATABASE_URL" ]; then
  echo "⚠️  AVISO: DATABASE_URL não configurada!"
  echo "Configure a variável DATABASE_URL no Railway:"
  echo "DATABASE_URL=mysql://usuario:senha@host:porta/database"
else
  echo "✅ DATABASE_URL configurada"
fi

# 4. Criar tabelas do banco (se necessário)
echo "📊 Preparando banco de dados..."
# O banco será criado automaticamente na primeira execução

echo "✅ Setup concluído! Iniciando aplicação..."
