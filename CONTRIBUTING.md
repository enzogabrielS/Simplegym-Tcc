# Contribuir com o SimpleGym

Descreva o problema ou a melhoria em uma issue. Para enviar código, crie uma branch, mantenha a alteração focada e informe como verificou o resultado na pull request.

## Desenvolvimento

Siga a instalação do [README](README.md). Não adicione credenciais, contas reais, backups ou arquivos do runtime. O arquivo privado `config.local.php` não deve ser versionado; o exemplo permanece sem credenciais.

## Testes de integração

Os testes usam PHP, MySQL real e Node.js 22 ou superior. Não exigem pacotes npm. As verificações incluem cadastro, login, proteção de rotas, sessão persistente, CSRF, gravação e isolamento de dados entre contas.

1. Crie um banco **vazio e descartável**, chamado `simplegym_relational_test`, e conceda acesso a um usuário exclusivo de testes. A preparação do esquema precisa de permissões de criação e alteração de tabelas.
2. Configure a conexão para esse banco. O exemplo abaixo usa PowerShell; preencha somente no seu ambiente:

```powershell
$env:SIMPLEGYM_DB_HOST = '127.0.0.1'
$env:SIMPLEGYM_DB_PORT = '3306'
$env:SIMPLEGYM_DB_NAME = 'simplegym_relational_test'
$env:SIMPLEGYM_DB_USER = 'seu_usuario_de_testes'
$env:SIMPLEGYM_DB_PASSWORD = 'sua_senha_de_testes'
php simplegym-suporte/preparar-teste.php
php -S 127.0.0.1:8081 -t simplegym router.php
```

3. Em outro terminal, repita as variáveis da conexão e execute:

```powershell
$env:SIMPLEGYM_TEST_URL = 'http://127.0.0.1:8081'
$env:SIMPLEGYM_TEST_PHP = (Get-Command php).Source
$env:SIMPLEGYM_TEST_PHP_EXT = 'C:\caminho\para\php\ext'
node simplegym-suporte/testes/auth.integration.mjs
```

Os scripts recusam a preparação de um banco não vazio e a limpeza fora do banco de testes. As contas temporárias geradas pelo teste são removidas ao final. Pare o servidor de testes e remova as variáveis do terminal ao retornar ao desenvolvimento normal.

Para alterações visuais, verifique também celular e desktop, os temas e a navegação pelo teclado. Não altere o comportamento de treinos, estatísticas ou contas sem relação com a correção proposta.
