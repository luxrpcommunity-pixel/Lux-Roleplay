<?php
include 'db.php';
$id = $_GET['id'] ?? 0;
$stmt = $pdo->prepare("SELECT * FROM denuncias WHERE id = ?");
$stmt->execute([$id]);
$denuncia = $stmt->fetch(PDO::FETCH_ASSOC);
$denuncia['provas'] = json_decode($denuncia['provas']);
echo json_encode($denuncia);
