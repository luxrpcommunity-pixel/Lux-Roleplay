<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

$username = $_GET['username'] ?? null;

if (!$username) {
    echo json_encode(["error" => "Usuário não informado"]);
    exit;
}

// Conecte no banco de dados usado pelo servidor MTA
$conn = new mysqli("localhost", "root", "", "luxrp");

if ($conn->connect_error) {
    echo json_encode(["error" => "Erro de conexão com o banco"]);
    exit;
}

$sql = "SELECT username, email, level, money, faction, job, hours, rp_score FROM players WHERE username = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode($result->fetch_assoc());
} else {
    echo json_encode(["error" => "Usuário não encontrado"]);
}
?>
