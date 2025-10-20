<?php
// =======================================
// 📁 API: Enviar Denúncia - Lux Roleplay
// =======================================

header('Content-Type: application/json');
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/../db_connect.php'; // Caminho absoluto seguro
session_start();

// 🔒 Verifica se o usuário está logado
if (!isset($_SESSION['user_id'])) {
    echo json_encode([
        "status" => "error",
        "message" => "Você precisa estar logado para enviar uma denúncia."
    ]);
    exit;
}

$user_id = $_SESSION['user_id'];
$nomeInfrator = trim($_POST['nomeInfrator'] ?? '');
$regraViolada = trim($_POST['regraViolada'] ?? '');
$relato = trim($_POST['relato'] ?? '');
$files = $_FILES['provas'] ?? null;

// 🧩 Validação de campos obrigatórios
if (empty($nomeInfrator) || empty($regraViolada) || empty($relato)) {
    echo json_encode([
        "status" => "error",
        "message" => "Preencha todos os campos obrigatórios."
    ]);
    exit;
}

// 🗂️ Pasta de uploads (cria se não existir)
$uploadDir = __DIR__ . '/../uploads/denuncias/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

// 📸 Processa arquivos enviados
$uploadedFiles = [];
if ($files && isset($files['tmp_name'])) {
    for ($i = 0; $i < count($files['tmp_name']); $i++) {
        if ($i >= 3) break; // máximo de 3 arquivos

        $ext = strtolower(pathinfo($files['name'][$i], PATHINFO_EXTENSION));
        if (!in_array($ext, ['jpg', 'jpeg', 'png', 'mp4', 'webm'])) continue;

        $fileName = uniqid("denuncia_") . '.' . $ext;
        $dest = $uploadDir . $fileName;

        if (move_uploaded_file($files['tmp_name'][$i], $dest)) {
            // Caminho relativo (para salvar no banco)
            $uploadedFiles[] = 'uploads/denuncias/' . $fileName;
        }
    }
}

$provasJson = json_encode($uploadedFiles);

// 💾 Salva a denúncia no banco
try {
    $stmt = $pdo->prepare("
        INSERT INTO denuncias 
        (user_id, nome_infrator, regra_violada, relato, provas, created_at) 
        VALUES (?, ?, ?, ?, ?, NOW())
    ");
    $stmt->execute([$user_id, $nomeInfrator, $regraViolada, $relato, $provasJson]);

    echo json_encode([
        "status" => "success",
        "message" => "✅ Denúncia enviada com sucesso! Nossa equipe irá analisar."
    ]);
} catch (PDOException $e) {
    echo json_encode([
        "status" => "error",
        "message" => "Erro ao salvar denúncia: " . $e->getMessage()
    ]);
}
