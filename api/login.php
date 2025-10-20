<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

// Garante que está importando o banco
require_once __DIR__ . '/db_connect.php';

// Recebe dados enviados pelo JavaScript
$rawData = file_get_contents('php://input');
$input = json_decode($rawData, true);

// Valida o JSON recebido
if (!$input || !isset($input['username']) || !isset($input['password'])) {
    echo json_encode(['status' => 'error', 'message' => 'Dados inválidos recebidos.']);
    exit;
}

$username = trim($input['username']);
$password = $input['password'];

// Verifica se campos estão preenchidos
if (empty($username) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Preencha todos os campos.']);
    exit;
}

try {
    // Consulta o usuário
    $stmt = $pdo->prepare("SELECT * FROM accounts WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user) {
        echo json_encode(['status' => 'error', 'message' => 'Usuário não encontrado.']);
        exit;
    }

    // 🔑 Verifica senha com MD5
    if ($user['password'] !== md5($password)) {
        echo json_encode(['status' => 'error', 'message' => 'Senha incorreta.']);
        exit;
    }

    // ✅ Login bem-sucedido
    echo json_encode([
        'status' => 'success',
        'message' => 'Login realizado com sucesso!',
        'username' => $user['username'],
        'email' => $user['email']
    ]);

} catch (Exception $e) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Erro no servidor: ' . $e->getMessage()
    ]);
    exit;
}
?>
