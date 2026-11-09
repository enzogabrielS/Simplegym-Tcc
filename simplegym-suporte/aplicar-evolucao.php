<?php
// Fora da pasta pública. Executar no terminal: php aplicar-evolucao.php --apply
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$app = getenv('SIMPLEGYM_APP') ?: dirname(__DIR__) . '/simplegym';
require $app . '/assets/php/banco.php';
$db = conectarBanco();
$cols = $db->query('SHOW COLUMNS FROM treino_sessoes')->fetchAll(PDO::FETCH_COLUMN);
$tabelas = $db->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
$colunaPendente = !in_array('codigo_registro', $cols, true);
$faltantes = array_diff(['historico_treinos', 'historico_exercicios'], $tabelas);
echo 'Coluna pendente: ' . (int) $colunaPendente . '; tabelas pendentes: ' . count($faltantes) . PHP_EOL;
if (($argv[1] ?? '--check') !== '--apply' || (!$colunaPendente && !$faltantes)) exit;
$arquivo = __DIR__ . '/banco/atualizar-evolucao.sql';
$sql = file_get_contents($arquivo);
if (!$sql) throw new RuntimeException('SQL de atualização não encontrado.');
$lock = $app . '/assets/php/.maintenance';
$handle = @fopen($lock, 'x');
if (!$handle) throw new RuntimeException('Já existe uma manutenção em andamento.');
fclose($handle);
$backup = (getenv('SIMPLEGYM_BACKUP') ?: __DIR__ . '/backups/evolucao-' . date('Ymd-His'));
try {
    if (!is_dir($backup) && !mkdir($backup, 0700, true)) throw new RuntimeException('Não foi possível criar o backup.');
    $dump = fopen($backup . '/antes.sql', 'x');
    if (!$dump) throw new RuntimeException('Não foi possível criar o arquivo de backup.');
    $write = function ($text) use ($dump) {
        if (fwrite($dump, $text) !== strlen($text)) throw new RuntimeException('Backup incompleto.');
    };
    $db->beginTransaction();
    $write("-- Banco anterior à evolução. Dados privados. Restaurar em banco vazio.\nSET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS=0;\n");
    foreach ($tabelas as $tabela) {
        $safe = '`' . str_replace('`', '``', $tabela) . '`';
        $write($db->query("SHOW CREATE TABLE $safe")->fetch(PDO::FETCH_NUM)[1] . ";\n");
        $columns = [];
        foreach ($db->query("SHOW COLUMNS FROM $safe") as $col) {
            if (!preg_match('/(?:STORED|VIRTUAL) GENERATED/', $col['Extra'])) $columns[] = '`' . str_replace('`', '``', $col['Field']) . '`';
        }
        $list = implode(',', $columns);
        foreach ($db->query("SELECT $list FROM $safe") as $row) {
            $values = array_map(function ($v) use ($db) { return $v === null ? 'NULL' : $db->quote((string) $v); }, array_values($row));
            $write("INSERT INTO $safe ($list) VALUES (" . implode(',', $values) . ");\n");
        }
    }
    $write("SET FOREIGN_KEY_CHECKS=1;\n");
    fflush($dump); fclose($dump);
    $db->commit();
    if ($colunaPendente) $db->exec('ALTER TABLE treino_sessoes ADD COLUMN codigo_registro VARCHAR(100) NULL');
    if (!preg_match_all('/CREATE TABLE IF NOT EXISTS .*?ENGINE=InnoDB[^;]*;/s', $sql, $matches) || count($matches[0]) !== 2) throw new RuntimeException('Estrutura inválida.');
    foreach ($matches[0] as $create) $db->exec($create);
    echo "Atualização concluída. Backup: $backup/antes.sql\n";
} finally {
    if ($db->inTransaction()) $db->rollBack();
    unlink($lock);
}
