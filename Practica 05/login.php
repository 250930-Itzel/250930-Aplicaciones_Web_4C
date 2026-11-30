<?php
declare(strict_types=1);
session_start();
require_once __DIR__ . '/config/conexion.php';
if (isset($_SESSION['usuario_id'])) { header('Location: panel.php'); exit; }
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $usuario = trim((string)($_POST['usuario'] ?? ''));
    $password = (string)($_POST['password'] ?? '');
    if ($usuario === '' || $password === '') {
        $error = 'Escribe tu usuario y contraseña.';
    } else {
        $stmt = $pdo->prepare('SELECT id, nombres, apellido_paterno, nombre_usuario, password_hash FROM usuarios WHERE nombre_usuario = :usuario LIMIT 1');
        $stmt->execute([':usuario' => $usuario]);
        $cuenta = $stmt->fetch();
        if ($cuenta && password_verify($password, $cuenta['password_hash'])) {
            session_regenerate_id(true);
            $_SESSION['usuario_id'] = (int)$cuenta['id'];
            $_SESSION['nombre_usuario'] = $cuenta['nombre_usuario'];
            $_SESSION['nombre_completo'] = $cuenta['nombres'] . ' ' . $cuenta['apellido_paterno'];
            header('Location: panel.php'); exit;
        }
        $error = 'Usuario o contraseña incorrectos.';
    }
}
?>
<!DOCTYPE html><html lang="es"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MecaGest | Iniciar sesión</title><link rel="stylesheet" href="CSS/Styles.css">
<style>
.login-page{min-height:100vh;display:grid;place-items:center;padding:24px;background:linear-gradient(145deg,#f8f2fb,#f1e9f7 52%,#fff5fa)}
.login-card{width:min(100%,460px);padding:36px;background:#fffaff;border:1px solid #e6d5ec;border-radius:24px;box-shadow:0 18px 50px #49305220}
.login-card h1{text-align:center;color:#76508f;margin:0 0 8px}.login-card p{text-align:center;color:#806f89}
.login-card label{display:block;margin:18px 0 7px;font-weight:700;color:#594563}
.login-card input{box-sizing:border-box;width:100%;padding:13px;border:1px solid #e2cfe8;border-radius:12px;background:#fff7fc;color:#493a51}
.login-card button{width:100%;padding:14px;margin-top:22px;border:0;cursor:pointer;color:white;background:linear-gradient(125deg,#76508f,#a36ca6)}
.login-error{padding:12px;background:#fff0f6;color:#a53e70;border-radius:12px}
.login-links{text-align:center;margin-top:20px}.login-links a{color:#76508f;font-weight:700}
.login-brand{text-align:center;font-size:2rem;margin-bottom:10px;color:#76508f}
</style></head><body class="login-page"><main class="login-card">
<div class="login-brand">✦ MecaGest ✦</div><h1>Iniciar sesión</h1><p>Ingresa con tu nombre de usuario y contraseña.</p>
<?php if (isset($_GET['registro']) && $_GET['registro'] === 'exitoso'): ?>
<p style="padding:12px;background:#eaf8ef;color:#28734b;border-radius:12px">Tu cuenta se registró correctamente. Ya puedes iniciar sesión.</p>
<?php endif; ?>
<?php if ($error !== ''): ?><div class="login-error" role="alert"><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></div><?php endif; ?>
<form method="POST" action="login.php">
<label for="usuario">Nombre de usuario</label><input id="usuario" name="usuario" type="text" autocomplete="username" required>
<label for="password">Contraseña</label><input id="password" name="password" type="password" autocomplete="current-password" required>
<button type="submit">Entrar a MecaGest</button></form>
<div class="login-links">¿Aún no tienes cuenta? <a href="index.php">Crear una cuenta</a></div>
</main></body></html>