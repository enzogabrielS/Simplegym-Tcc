# Evolução do SimpleGym

A nova aba Evolução mostra os dias de treino dos últimos 30 dias, um seletor de
exercício, gráfico de até 12 registros recentes e os quatro últimos resultados.
Para força, a comparação usa carga (kg ou lb) quando houver carga registrada,
ou repetições para exercícios sem carga. Para cardio usa minutos e para a prancha
padrão usa segundos. A comparação não mistura tipos diferentes de medida.
O valor de carga é o configurado no exercício, sem multiplicação por halteres/lados.
O gráfico representa valores registrados; não prescreve aumentos de carga.

## Histórico

Ao concluir todas as séries do treino, o aplicativo salva uma cópia dos exercícios,
nome do treino, séries, repetições/duração e carga utilizada. Não há dados anteriores
inventados: as datas antigas aparecem na constância, mas os resultados detalhados
passam a ser registrados após a atualização. Os valores são os configurados durante
a sessão, não medições automáticas da execução física.

Pausas e treinos incompletos não criam resultados concluídos. A sessão mantém seu
identificador ao ser retomada. Reenvios do mesmo identificador não duplicam o
histórico. Repetições sem XP aparecem identificadas e não aumentam XP ou contador.
Editar/excluir um treino ou exercício não modifica as cópias já salvas. Excluir a
conta remove também todo o histórico, por relações com exclusão em cascata.

## Publicação em banco existente

1. Faça backup do banco e dos arquivos.
2. Selecione o banco no HeidiSQL e execute **uma vez**
   `banco/atualizar-evolucao.sql`. Adiciona `treino_sessoes.codigo_registro` e
   as tabelas `historico_treinos` / `historico_exercicios`.
3. Envie os arquivos listados abaixo. Preserve as credenciais do servidor em
   `banco.php`; não envie as credenciais locais.

Como alternativa ao SQL manual, `php aplicar-evolucao.php --apply`, nesta pasta
de suporte, cria backup completo e aplica apenas a estrutura faltante. O script
funciona somente pelo terminal e nunca deve ser enviado à pasta pública.

Para instalação nova em banco vazio, `banco/simplegym.sql` contém a estrutura completa.
Não o importe sobre um banco antigo para fazer uma atualização.

## Arquivos do aplicativo alterados

- `views/app.php`
- `assets/js/app.js`
- `assets/js/evolution.js` (novo)
- `assets/css/evolution.css` (novo)
- `assets/php/banco.php`
- `assets/php/validar-dados.php`
- `assets/php/dados.php`
- `assets/php/evolucao.php` (novo)

## Validação

Testes com PHP/MySQL reais em banco separado: privacidade entre contas, persistência,
identificador da sessão após retomada, resultados em repetições sem XP, deduplicação,
validação de campos, conflito de versão, preservação após exclusões e remoção da conta.
Navegador: estados vazio e com registros, conclusão/retomada de treino, três temas,
larguras de 320/390/1280 px, conversão para libras, cardio e recuperação de falha de
consulta. As imagens externas foram simuladas nos testes de layout.

PHP local 8.5.10 e MySQL 8.4.11. A sintaxe continua compatível com PHP 7.4;
o ambiente Carmine não foi modificado nem testado diretamente.
