# Evolução: conquistas visuais

Atualização visual de 24/10/2026. Não altera banco, XP ou contagem de treinos.

- Cartão com progresso circular até o próximo marco e indicação do último alcançado.
- Medalhas de marcos calculadas a partir de `totalWorkouts` já salvo na conta.
- Marcos iniciais: 1, 5, 10, 25, 50, 100, 150, 200, 250, 365, 500, 750 e 1000;
  depois, intervalos de 250. Não representam uma nova pontuação.
- Destaque da maior carga/repetição/duração dentre os registros recentes exibidos.
  O texto especifica o período; não anuncia recorde de todo o histórico.
- Comparação positiva quando o valor atual supera o inicial dos registros comparáveis.
- Registros detalhados em seção expansível; calendário de constância preservado.
- Animação breve na primeira exibição ou mudança da contagem; respeita movimento reduzido.

Arquivos atualizados:

- `assets/js/evolution.js`
- `assets/css/evolution.css`
- `views/app.php` (versão dos arquivos para atualizar o cache)

Para publicar, envie apenas esses arquivos. Nenhum SQL é necessário nesta atualização.

Verificação feita com a conta local de demonstração: três temas, larguras de
320/390/1280 pixels, estados com zero e um treino, resultados em alta e queda,
consulta dos registros e movimento reduzido. Os cenários de dados foram usados
somente em memória no navegador; as informações salvas da conta não foram alteradas.
