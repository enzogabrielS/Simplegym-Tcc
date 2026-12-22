<?php
// Importa o SQL atual somente em um banco de testes vazio, criado previamente.
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require dirname(__DIR__) . '/simplegym/assets/php/banco.php';
$db = conectarBanco();
if ($db->query('SELECT DATABASE()')->fetchColumn() !== 'simplegym_relational_test') {
    throw new RuntimeException('Configure SIMPLEGYM_DB_NAME=simplegym_relational_test.');
}
if ($db->query('SHOW TABLES')->fetchColumn() !== false) {
    throw new RuntimeException('O banco de testes deve estar vazio. Nenhum dado foi alterado.');
}
$sql = file_get_contents(dirname(__DIR__) . '/sqlsimplegym.sql');
if ($sql === false) throw new RuntimeException('SQL de instalação não encontrado.');
$db->exec($sql);
echo "Banco isolado de testes preparado com o SQL de instalação.\n";
