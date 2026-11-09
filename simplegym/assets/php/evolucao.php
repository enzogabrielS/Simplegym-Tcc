<?php
require __DIR__ . '/funcoes.php';
$usuario = exigirUsuario();
if ($_SERVER['REQUEST_METHOD'] !== 'GET') responder(['message' => 'Método não permitido.'], 405);
$hoje = $_GET['date'] ?? '';
if (!is_string($hoje) || !preg_match('/^\d{4}-\d{2}-\d{2}$/D', $hoje)) responder(['message' => 'Data inválida.'], 422);
$partes = explode('-', $hoje);
if (!checkdate((int) $partes[1], (int) $partes[2], (int) $partes[0]) || (int) $partes[0] < 1000) responder(['message' => 'Data inválida.'], 422);
$exercicio = $_GET['exercise'] ?? '';
if (!is_string($exercicio) || ($exercicio !== '' && !preg_match('/^[a-zA-Z0-9_-]{1,100}$/D', $exercicio))) responder(['message' => 'Exercício inválido.'], 422);
$db = conectarBanco();
$db->beginTransaction();
try {
    $resposta = carregarEvolucao((int) $usuario['id'], $hoje, $exercicio);
    $db->commit();
} catch (Throwable $erro) {
    if ($db->inTransaction()) $db->rollBack();
    throw $erro;
}
responder($resposta);
