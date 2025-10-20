<?php
include 'db.php';
$stmt = $pdo->query("SELECT * FROM denuncias ORDER BY id DESC");
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
