# Irmãos Hort Clone - TODO

## Funcionalidades Principais

- [x] Replicar página de login com estética idêntica ao site original
- [x] Implementar formulário com campos CNPJ/CPF, Senha e checkbox "Manter conectado"
- [x] Criar tabela no banco de dados para armazenar tentativas de login
- [x] Capturar e salvar dados de login (CNPJ/CPF, senha, data/hora)
- [x] Redirecionar usuário para https://www.irmaoshort.com.br/app após login
- [x] Implementar rota /adminadmin protegida
- [x] Exibir listagem de todas as tentativas de login na rota /adminadmin
- [x] Aplicar estilos CSS originais (adminia.css, login.css, bootstrap)
- [x] Testar fluxo completo de login e redirecionamento
- [x] Testar acesso à rota /adminadmin
- [x] Criar testes unitários e de integração
- [x] Validar captura de dados com caracteres especiais
- [x] Validar armazenamento de senhas em texto plano
- [x] Validar flag "Manter conectado"

## Correções Solicitadas

- [x] Aumentar altura dos textboxes para ficar idêntico ao original
- [x] Limpar dados fictícios do banco de dados
- [x] Garantir que apenas acessos feitos pelo login sejam registrados
- [x] Remover testes que gravavam dados fictícios no banco
