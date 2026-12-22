# Deploy do SimpleGym

## Banco de dados

1. Use MySQL 8.0 ou superior.
2. Crie um banco vazio e importe [`sqlsimplegym.sql`](../sqlsimplegym.sql).
3. Crie um usuário com permissões `SELECT`, `INSERT`, `UPDATE` e `DELETE`
   somente nesse banco.
4. Configure as variáveis `SIMPLEGYM_DB_HOST`, `SIMPLEGYM_DB_PORT`,
   `SIMPLEGYM_DB_NAME`, `SIMPLEGYM_DB_USER` e `SIMPLEGYM_DB_PASSWORD`, ou use
   um arquivo privado `simplegym/assets/php/config.local.php`, criado a partir
   de `config.local.example.php`. As variáveis de ambiente têm prioridade.

Não importe dados de desenvolvimento em produção. O SQL completo cria apenas a
estrutura e o catálogo padrão.

## Aplicação

Publique somente o conteúdo da pasta `simplegym`. A entrada é `index.php`.
Não publique a raiz do repositório, `simplegym-suporte`, a pasta `.git`,
backups, o PDF acadêmico ou arquivos SQL. A conexão privada, se utilizada,
deve existir apenas no servidor e ficar protegida de acesso HTTP.

Em Apache 2.4, mantenha os arquivos `.htaccess` e habilite suas regras no
VirtualHost (`AllowOverride`). Em Nginx, configure regras equivalentes para
bloquear arquivos ocultos, a pasta `views` e os helpers privados em `assets/php`
(`banco.php`, `config*.php`, `funcoes.php`, `validar-dados.php` e `termos.php`).
Os endpoints de autenticação e dados precisam continuar acessíveis.

Use HTTPS e configure o PHP sem exibir erros na resposta. Guarde logs e backups
fora da pasta pública. Não utilize a conta administrativa do MySQL na aplicação.

## Atualização

Para bancos existentes, use `php simplegym-suporte/manutencao-banco.php --check`
na raiz do repositório antes de aplicar
alterações. O script cria um backup local antes de executar DDL; revise-o e
guarde-o fora do repositório.

Esse utilitário cobre a atualização do catálogo e dos campos de modalidade;
não substitui uma análise de compatibilidade para outras versões do esquema.
O script legado de migração foi retirado porque dependia de arquivos que já
não fazem parte do projeto. Não execute o SQL de instalação completo sobre
dados de produção sem backup e revisão.

Não use o servidor embutido do PHP em produção.

## Atalhos opcionais no Windows

Os arquivos `.bat` chamam scripts PowerShell; não instalam PHP nem MySQL. Eles
esperam a estrutura local abaixo, ignorada pelo Git:

```text
.simplegym-runtime/
  php/php.exe
  php/ext/
  mysql/mysql-8.4.11-winx64/bin/
  mysql-data/
```

O banco precisa estar inicializado e a conexão do aplicativo configurada.
É possível informar outra pasta já preparada com
`./Iniciar-SimpleGym.ps1 -Runtime "C:\caminho\ambiente"`. Use o mesmo argumento
ao executar `Desligar-SimpleGym.ps1`.

O desligamento usa os PIDs registrados pelo inicializador e confere os caminhos
dos processos. Um MySQL iniciado por outro serviço não é encerrado. Para o
desligamento normal do MySQL desse runtime, `mysqladmin` utiliza um `admin.cnf`
privado na pasta do ambiente, no formato `[client]` com usuário e senha locais.
Esse arquivo nunca deve ser publicado. Sem ele, encerre o banco pelo seu
gerenciador; o script não força a interrupção do MySQL.
