<?php
include 'db.php';
$id = $_GET['id'] ?? 0;
$status = $_GET['status'] ?? 'pendente';
$stmt = $pdo->prepare("UPDATE denuncias SET status = ? WHERE id = ?");
$stmt->execute([$status, $id]);
echo json_encode(["status" => "success", "message" => "Status atualizado."]);
