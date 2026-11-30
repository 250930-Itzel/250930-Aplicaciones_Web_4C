<?php
declare(strict_types=1);
session_start();
if (!isset($_SESSION['usuario_id'])) { header('Location: login.php'); exit; }
$nombre = htmlspecialchars((string)($_SESSION['nombre_completo'] ?? $_SESSION['nombre_usuario']), ENT_QUOTES, 'UTF-8');
$usuario = htmlspecialchars((string)$_SESSION['nombre_usuario'], ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MecaGest | Panel principal</title><link rel="stylesheet" href="CSS/Styles.css">
<style>.panel-page{min-height:100vh;padding:28px;display:grid;place-items:center;background:linear-gradient(145deg,#f8f2fb,#f1e9f7 52%,#fff5fa)}
.panel-card{width:min(100%,760px);padding:36px;background:#fffaff;border:1px solid #e6d5ec;border-radius:24px;box-shadow:0 18px 50px #49305220}
.panel-card h1{color:#76508f}.panel-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.panel-actions a{display:inline-block;text-decoration:none;padding:13px 20px;border-radius:999px;font-weight:700}
.panel-primary{color:white;background:linear-gradient(125deg,#76508f,#a36ca6)}.panel-secondary{color:#654779;background:#fff4fb;border:1px solid #ddc6e7}</style>
</head><body class="panel-page"><main class="panel-card"><p class="eyebrow">Sesión iniciada</p>
<h1>¡Bienvenido, <?= $nombre ?>!</h1><p>Has ingresado correctamente a MecaGest.</p><p><strong>Usuario:</strong> <?= $usuario ?></p>
<div class="panel-actions"><a class="panel-primary" href="index.php">Abrir formulario MecaGest</a><a class="panel-secondary" href="logout.php">Cerrar sesión</a></div>
</main></body></html>