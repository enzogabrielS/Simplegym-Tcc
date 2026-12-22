# SimpleGym

**Seu treino, sua evolução.**

Aplicação web para organizar treinos de musculação e calistenia e acompanhar a própria evolução. Desenvolvida como Trabalho de Conclusão de Curso, com interface em português e layout adaptado a celulares e computadores.

[Trabalho acadêmico (PDF)](docs/SimpleGym_TCC.pdf) · [Instalação em servidor](simplegym-suporte/DEPLOY.md) · [Como contribuir](CONTRIBUTING.md)

## O que o aplicativo oferece

- Conta pessoal com cadastro, login, sessão persistente e gerenciamento do perfil.
- Biblioteca de exercícios com busca, filtros por modalidade e grupo muscular, diagramas e orientações em português.
- Exercícios pessoais com imagem, descrição, séries, repetições e carga.
- Criação e edição de treinos e organização da agenda semanal.
- Execução de treinos com controle de séries, pausa e retomada.
- Evolução com histórico, tempo de atividade, sequência de dias, XP e níveis.
- Preferências de modalidade, unidade de carga e aparência, além de foto de perfil.

O foco principal são praticantes intermediários e avançados que desejam organizar sua rotina. As orientações servem para consulta e não substituem o acompanhamento de um profissional.

## Tecnologias

| Camada | Implementação |
| --- | --- |
| Interface | HTML, CSS, JavaScript, Poppins e ícones Lucide |
| Servidor | PHP com PDO e sessões |
| Persistência | MySQL e tabelas relacionais |
| Catálogo | Dados e diagramas musculares baseados no Anatome |

Não há etapa de compilação nem instalação de dependências com npm ou Composer. Fontes, ícones e imagens externas precisam de acesso à internet.

## Executar localmente

### 1. Preparar o ambiente

Instale PHP com a extensão `pdo_mysql` e MySQL **8.0 ou superior**. O código mantém compatibilidade com PHP 7.4; para uma instalação nova, utilize uma versão do PHP que ainda receba atualizações de segurança. Um servidor compatível com PHP é necessário: abrir os arquivos diretamente ou usar apenas hospedagem estática não executa o aplicativo.

```sh
git clone https://github.com/enzogabrielS/Simplegym-Tcc.git
cd Simplegym-Tcc
```

### 2. Importar o banco

No HeidiSQL ou outro cliente MySQL:

1. Crie um banco vazio chamado `simplegym`, com codificação `utf8mb4`.
2. Selecione esse banco e execute [`sqlsimplegym.sql`](sqlsimplegym.sql).
3. Use um usuário próprio do aplicativo com permissões `SELECT`, `INSERT`, `UPDATE` e `DELETE` nesse banco. A importação inicial precisa de uma conta com permissão para criar a estrutura.

O SQL contém a estrutura e o catálogo inicial; não inclui contas de usuários nem senhas de acesso. Para um banco já existente, consulte o guia de atualização antes de importar qualquer SQL.

### 3. Configurar a conexão

Copie [`simplegym/assets/php/config.local.example.php`](simplegym/assets/php/config.local.example.php) como `config.local.php`, na mesma pasta. Preencha os dados do seu próprio MySQL:

```php
<?php
return [
    'servidor' => '127.0.0.1',
    'porta' => '3306',
    'banco' => 'simplegym',
    'usuario' => 'seu_usuario',
    'senha' => 'sua_senha_local',
];
```

Esse arquivo é ignorado pelo Git. Em servidores, também é possível usar variáveis de ambiente, que têm prioridade sobre o arquivo local:

| Variável | Informação |
| --- | --- |
| `SIMPLEGYM_DB_HOST` | Endereço do MySQL |
| `SIMPLEGYM_DB_PORT` | Porta do MySQL |
| `SIMPLEGYM_DB_NAME` | Nome do banco |
| `SIMPLEGYM_DB_USER` | Usuário do aplicativo |
| `SIMPLEGYM_DB_PASSWORD` | Senha desse usuário |

### 4. Iniciar

Na raiz do repositório:

```sh
php -S 127.0.0.1:8080 -t simplegym router.php
```

Acesse **http://127.0.0.1:8080** e crie sua conta. Para encerrar o servidor iniciado pelo terminal, pressione `Ctrl+C`.

Os atalhos `Iniciar-SimpleGym.bat` e `Desligar-SimpleGym.bat` são opcionais para Windows e exigem um runtime local já preparado; PHP, MySQL e dados do ambiente não são distribuídos no repositório. Veja os detalhes no [guia de ambiente](simplegym-suporte/DEPLOY.md#atalhos-opcionais-no-windows).

## Organização do projeto

```text
simplegym/                  Pasta pública da aplicação
  index.php                 Entrada protegida por autenticação
  auth/                     Login e cadastro
  assets/css/               Estilos e temas
  assets/js/                Interface e comunicação com o servidor
  assets/php/               Autenticação, validação e persistência
  views/                    Templates internos
simplegym-suporte/          Manutenção e testes, fora da pasta pública
docs/SimpleGym_TCC.pdf       Trabalho final enviado pelos autores
sqlsimplegym.sql            Instalação completa do banco e catálogo
router.php                  Roteamento para desenvolvimento local
```

Para publicar, a raiz pública do servidor deve apontar para **`simplegym/`**, preservando os bloqueios de acesso aos arquivos internos. Consulte o [guia de deploy](simplegym-suporte/DEPLOY.md).

## Contribuir

Correções e melhorias são bem-vindas. Abra uma issue descrevendo o problema ou envie uma pull request com a alteração e a validação realizada. Consulte [CONTRIBUTING.md](CONTRIBUTING.md) para executar os testes em um banco isolado.

Credenciais, dumps com dados pessoais, sessões e backups devem permanecer fora do Git. Para reportar informações sensíveis, consulte [SECURITY.md](SECURITY.md).

## Trabalho acadêmico e licença

O [TCC final do SimpleGym](docs/SimpleGym_TCC.pdf) está disponível para consulta, preservado conforme o arquivo fornecido pelos autores.

O código original do projeto é disponibilizado sob a [licença MIT](LICENSE). O PDF acadêmico, marcas e materiais de terceiros não são abrangidos por essa licença; seus direitos e créditos permanecem com os respectivos autores. As fontes e dependências estão descritas em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
