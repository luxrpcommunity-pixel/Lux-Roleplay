<?php
// Configurações e conexão com o banco de dados
require_once __DIR__ . '/db_connect.php'; 

// O MTA enviará os dados via método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Método não permitido
    die("Apenas requisições POST são permitidas.");
}

// O MTA geralmente envia os dados como form-data (POST simples)
$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

// Retorna 'FALHA' se os dados estiverem faltando
if (empty($username) || empty($password)) {
    echo 'FALHA|Dados faltando'; 
    exit;
}

try {
    // 1. Consulta o usuário
    $stmt = $pdo->prepare("SELECT * FROM accounts WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user) {
        // 2. Usuário não encontrado
        echo 'FALHA|Usuario nao existe';
        exit;
    }

    // 3. Verifica a senha com o hash seguro
    if (!password_verify($password, $user['password'])) {
        // Senha incorreta
        echo 'FALHA|Senha incorreta';
        exit;
    }

    // 4. Se chegou aqui, o login é VÁLIDO!
    // Retornamos 'SUCESSO' e podemos incluir dados adicionais, como o ID do usuário
    echo 'SUCESSO|' . $user['id'];

} catch (Exception $e) {
    // Erro inesperado
    error_log("Erro de login MTA: " . $e->getMessage());
    echo 'FALHA|Erro interno do servidor';
    exit;
}
?>