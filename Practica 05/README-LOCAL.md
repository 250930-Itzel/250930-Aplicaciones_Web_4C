# MecaGest – Práctica 05 (PHP + MySQL)

## Requisitos
- XAMPP instalado.
- Apache y MySQL iniciados desde el panel de control de XAMPP.
- PHP con PDO MySQL habilitado.

## Instalación local
1. Copia la carpeta **Practica 05** dentro de `C:\xampp\htdocs\`.
2. Abre `http://localhost/phpmyadmin`.
3. En phpMyAdmin, selecciona **Importar**, elige `database/mecagest.sql` y pulsa **Importar**.
4. Si MySQL tiene otra contraseña, modifica `config/conexion.php`. En XAMPP suele usarse `root` y contraseña vacía.
5. Abre `http://localhost/Practica%2005/login.php`.
6. Pulsa **Crear una cuenta**, completa el formulario y envíalo. Los datos se guardarán en MySQL.
7. Regresa al login e ingresa con tu nombre de usuario y contraseña.

## Archivos
- `login.php`: acceso mediante usuario y contraseña.
- `index.php`: formulario de registro conectado a la base de datos.
- `panel.php`: bienvenida tras iniciar sesión.
- `logout.php`: cerrar sesión.
- `config/conexion.php`: conexión PDO.
- `database/mecagest.sql`: estructura que se importa desde phpMyAdmin.

Las contraseñas se guardan con `password_hash()` y se verifican con `password_verify()`. Se utilizan consultas preparadas PDO.
