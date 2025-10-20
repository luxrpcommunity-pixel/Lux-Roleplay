<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db_connect.php';

// Recebe e decodifica o JSON
$input = json_decode(file_get_contents('php://input'), true);

$username = trim($input['username'] ?? '');
$password = $input['password'] ?? '';
$email = trim($input['email'] ?? '');

// Validação básica
if (empty($username) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Preencha todos os campos obrigatórios.']);
    exit;
}

// Verifica se o usuário já existe
$stmt = $pdo->prepare("SELECT id FROM accounts WHERE username = ?");
$stmt->execute([$username]);

if ($stmt->fetch()) {
    echo json_encode(['status' => 'error', 'message' => 'Usuário já existe.']);
    exit;
}

// Criptografa senha com MD5 (compatível com MTA)
$hash = md5($password);

// Insere novo usuário
$stmt = $pdo->prepare("INSERT INTO accounts (username, password, email) VALUES (?, ?, ?)");
$stmt->execute([$username, $hash, $email]);

echo json_encode(['status' => 'success', 'message' => 'Conta criada com sucesso!']);
?>
