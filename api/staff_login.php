<?php
session_start();
require_once "db_connect.php";
header("Content-Type: application/json");

$usuario = $_POST["usuario"] ?? "";
$senha = $_POST["senha"] ?? "";

if (!$usuario || !$senha) {
    echo json_encode(["status" => "erro", "mensagem" => "Preencha todos os campos."]);
    exit;
}

$stmt = $conn->prepare("SELECT id, senha, nivel FROM staff WHERE usuario = ?");
$stmt->bind_param("s", $usuario);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    if (password_verify($senha, $row["senha"])) {
        $_SESSION["staff_id"] = $row["id"];
        $_SESSION["usuario"] = $usuario;
        $_SESSION["nivel"] = $row["nivel"];
        echo json_encode(["status" => "sucesso"]);
    } else {
        echo json_encode(["status" => "erro", "mensagem" => "Senha incorreta."]);
    }
} else {
    echo json_encode(["status" => "erro", "mensagem" => "Usuário não encontrado."]);
}
?>
