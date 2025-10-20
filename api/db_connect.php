<?php
// Mostra erros do PHP (ajuda a depurar enquanto testa localmente)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// =======================================================================
// CONFIGURAÇÃO DA CONEXÃO DO SITE (PHP) PARA O NOVO BANCO DE DADOS DA HOST
// =======================================================================
// REMOVIDOS ESPAÇOS EM BRANCO NO FINAL DAS CREDENCIAIS!
$host = '191.96.224.79'; 
$db   = 'FxEHUqPk_lux'; // Nome do banco de dados confirmado
$user = 'FxEHUqPk_4657';
$pass = 'FIIA38!FYTyG'; 
$charset = 'utf8mb4';

// DSN (string de conexão)
$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

// Opções da conexão PDO
$options = [
    PDO::ATTR_ERRMODE               => PDO::ERRMODE_EXCEPTION, // mostra erros do PDO
    PDO::ATTR_DEFAULT_FETCH_MODE    => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES      => false,
];

try {
    // Tenta conectar
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    // Retorna erro detalhado em JSON (pra ver no navegador)
    http_response_code(500);
    // Para ambientes de produção, é melhor NÃO mostrar $e->getMessage()
    echo json_encode([
        'status' => 'error',
        'message' => 'Falha ao conectar com o banco. Verifique as credenciais no servidor.',
        'error' => $e->getMessage() // 👈 Mantenha para depuração
    ]);
    exit;
}

// A partir daqui, a variável $pdo está disponível para todos os seus scripts PHP (login.php, register.php)
?>