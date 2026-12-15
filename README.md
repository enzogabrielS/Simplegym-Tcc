# SimpleGym

Aplicação web de acompanhamento de treinos, exercícios e progresso pessoal.
O projeto utiliza PHP, JavaScript, HTML, CSS e MySQL.

## Estrutura

```text
simplegym/
├── index.php          Entrada da aplicação
├── assets/
│   ├── css/           Estilos
│   ├── js/            Comportamento do cliente
│   └── php/           Backend e acesso ao banco
├── auth/              Login e cadastro
└── views/             Telas da aplicação

sqlsimplegym.sql       Estrutura e catálogo inicial do banco
router.php             Regras do servidor PHP embutido
Iniciar-SimpleGym.*    Scripts de inicialização no Windows
simplegym-suporte/     Scripts de manutenção e deploy
```

## Requisitos

- PHP 7.4 ou superior, com extensão `pdo_mysql`
- MySQL 8.0 ou superior
- PowerShell, para usar os scripts de inicialização do Windows

## Configuração do banco

1. Crie um banco vazio chamado `simplegym`.
2. Importe o arquivo [`sqlsimplegym.sql`](sqlsimplegym.sql) no banco.
3. Informe os dados de acesso por variáveis de ambiente:

```powershell
$env:SIMPLEGYM_DB_HOST = "127.0.0.1"
$env:SIMPLEGYM_DB_PORT = "3306"
$env:SIMPLEGYM_DB_NAME = "simplegym"
$env:SIMPLEGYM_DB_USER = "seu_usuario"
$env:SIMPLEGYM_DB_PASSWORD = "sua_senha"
```

Para produção, consulte o guia de [`deploy`](simplegym-suporte/DEPLOY.md).

## Executar localmente

### Windows com ambiente local configurado

Execute o arquivo `Iniciar-SimpleGym.bat` ou o script PowerShell:

```powershell
.\Iniciar-SimpleGym.ps1
```

Por padrão, o script procura o PHP e o MySQL em um ambiente local próprio.
Também é possível informar outro diretório:

```powershell
.\Iniciar-SimpleGym.ps1 -Runtime "C:\caminho\para\.simplegym-runtime"
```

O servidor ficará disponível em <http://localhost:8080>.

### PHP e MySQL instalados no sistema

Com o banco configurado e a extensão `pdo_mysql` habilitada, execute na raiz do
projeto:

```powershell
php -S 127.0.0.1:8080 -t simplegym router.php
```

Depois, acesse <http://localhost:8080>. Não abra o arquivo `index.php`
diretamente no navegador.

## Desenvolvimento

- Desenvolva e altere apenas os arquivos dentro de [`simplegym/`](simplegym).
- Não publique `simplegym-suporte/`, arquivos SQL de manutenção ou credenciais.
- Use o servidor embutido do PHP apenas para desenvolvimento local.
- Para alterações no banco, consulte os scripts em
  [`simplegym-suporte/`](simplegym-suporte).

