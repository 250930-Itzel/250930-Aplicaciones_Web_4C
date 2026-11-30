<?php
declare(strict_types=1);
$host = 'localhost';
$baseDatos = 'mecagest';
$usuario = 'root';
$contrasena = ''; // Configuración predeterminada habitual de XAMPP.

try {
    $pdo = new PDO(
        "mysql:host={$host};dbname={$baseDatos};charset=utf8mb4",
        $usuario,
        $contrasena,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
} catch (PDOException $e) {
    error_log($e->getMessage());
    http_response_code(500);
    exit('No se pudo conectar con MySQL. Enciende Apache y MySQL en XAMPP e importa database/mecagest.sql desde phpMyAdmin.');
}
