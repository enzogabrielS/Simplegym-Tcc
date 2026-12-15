# Deploy do SimpleGym

## Banco de dados

1. Use MySQL 8.0 ou superior.
2. Crie um banco vazio e importe [`sqlsimplegym.sql`](../sqlsimplegym.sql).
3. Crie um usuário com permissões `SELECT`, `INSERT`, `UPDATE` e `DELETE`
   somente nesse banco.
4. Configure as variáveis `SIMPLEGYM_DB_HOST`, `SIMPLEGYM_DB_PORT`,
   `SIMPLEGYM_DB_NAME`, `SIMPLEGYM_DB_USER` e `SIMPLEGYM_DB_PASSWORD`, ou use
   `simplegym/assets/php/config.local.php` no ambiente local.

Não importe dados de desenvolvimento em produção. O SQL completo cria apenas a
estrutura e o catálogo padrão.

## Aplicação

Publique somente o conteúdo da pasta `simplegym`. A entrada é `index.php`.
Não publique `simplegym-suporte`, arquivos de backup, credenciais, SQL de
manutenção ou arquivos ocultos.

Em Apache, mantenha as regras `.htaccess`. Em Nginx, bloqueie arquivos ocultos,
a pasta `views` e os helpers privados em `assets/php`.

## Atualização

Para bancos existentes, use `manutencao-banco.php --check` antes de aplicar
alterações. O script cria um backup local antes de executar DDL; revise-o e
guarde-o fora do repositório.

Não use o servidor embutido do PHP em produção e não exponha as credenciais do
banco.
