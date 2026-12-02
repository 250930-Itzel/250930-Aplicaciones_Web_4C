CREATE DATABASE IF NOT EXISTS mecagest CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mecagest;
CREATE TABLE IF NOT EXISTS usuarios (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 titulo VARCHAR(20) NOT NULL,
 nombres VARCHAR(100) NOT NULL,
 apellido_paterno VARCHAR(80) NOT NULL,
 apellido_materno VARCHAR(80) NULL,
 genero VARCHAR(5) NOT NULL,
 fecha_nacimiento DATE NOT NULL,
 correo VARCHAR(150) NOT NULL UNIQUE,
 lada_pais VARCHAR(8) NOT NULL DEFAULT '+52',
 telefono VARCHAR(20) NOT NULL,
 horario_inicio TIME NOT NULL,
 horario_fin TIME NOT NULL,
 nombre_usuario VARCHAR(50) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 pais VARCHAR(80) NOT NULL,
 estado VARCHAR(80) NOT NULL,
 ciudad VARCHAR(100) NOT NULL,
 calle VARCHAR(120) NOT NULL,
 numero VARCHAR(20) NOT NULL,
 colonia VARCHAR(100) NOT NULL,
 codigo_postal CHAR(5) NOT NULL,
 creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Cuentas de demostración para probar el inicio de sesión.
-- INSERT IGNORE evita duplicados si este archivo se importa más de una vez.
-- Las contraseñas están generadas con password_hash() de PHP (bcrypt).
INSERT IGNORE INTO usuarios
(titulo, nombres, apellido_paterno, apellido_materno, genero, fecha_nacimiento,
 correo, lada_pais, telefono, horario_inicio, horario_fin, nombre_usuario,
 password_hash, pais, estado, ciudad, calle, numero, colonia, codigo_postal)
VALUES
('Srita.', 'Itzel Joseline', 'Sánchez', 'Hernández', 'F', '2000-01-15',
 'itzel.demo@example.com', '+52', '5550000001', '09:00:00', '18:00:00', 'itzel',
 '$2y$12$iDUK83t3LvkqDSXU/lFGxOxwVIO1cq0NOt7V0RKHUsm/UEpVzJYb6',
 'México', 'Hidalgo', 'Tulancingo', 'Calle de prueba', '100', 'Centro', '43600'),
('Sr', 'Roberto', 'Demo', '', 'M', '1995-05-20',
 'roberto.demo@example.com', '+52', '5550000002', '09:00:00', '18:00:00', 'roberto',
 '$2y$12$KMG4yhCpYieqo9PNj5e3w.9D3Db.j8FBS7fLPfB/ltYx.JggZ9C7y',
 'México', 'Hidalgo', 'Tulancingo', 'Calle de prueba', '101', 'Centro', '43600');
