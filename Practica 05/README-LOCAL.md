# MecaGest – Práctica 05 (PHP + MySQL)

## Requisitos
- XAMPP instalado.
- Apache y MySQL iniciados desde el panel de control de XAMPP.
- PHP con PDO MySQL habilitado.

## Instalación local
1. Copia la carpeta **Practica 05** dentro de `C:\xampp\htdocs\`.
2. Abre `http://localhost/phpmyadmin`.
3. En phpMyAdmin, selecciona **Importar**, elige `database/mecagest.sql` y pulsa **Importar**. El script crea la base de datos, la tabla y dos cuentas iniciales. Si ya habías importado una versión anterior, vuelve a importar este archivo actualizado; las cuentas se insertan sin duplicarse.
4. Si MySQL tiene otra contraseña, modifica `config/conexion.php`. En XAMPP suele usarse `root` y contraseña vacía.
5. Abre `http://localhost/Practica%2005/login.php`.

## Cuentas iniciales de demostración
Estas cuentas se insertan al importar `database/mecagest.sql`. Son cuentas de prueba; los correos y domicilios son datos ficticios.

| Persona | Usuario | Contraseña temporal |
|---|---|---|
| Itzel Joseline Sánchez Hernández | `itzel` | `MecaGest#Itzel26` |
| Roberto (apellido de demostración) | `roberto` | `MecaGest#Roberto26` |

Cambia las contraseñas después de probar el sistema y no reutilices estas claves en servicios personales.

## Archivos
- `login.php`: acceso mediante usuario y contraseña.
- `index.php`: formulario de registro conectado a la base de datos.
- `panel.php`: bienvenida tras iniciar sesión.
- `logout.php`: cerrar sesión.
- `config/conexion.php`: conexión PDO.
- `database/mecagest.sql`: estructura y cuentas iniciales para importar desde phpMyAdmin.

Las contraseñas se guardan con `password_hash()` y se verifican con `password_verify()`. Se utilizan consultas preparadas PDO.
