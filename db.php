<?php
// db.php - Archivo de conexión a la base de datos.

// Cabeceras para permitir el acceso cruzado (CORS).
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");
header("Content-Type: application/json; charset=UTF-8");

$host = "localhost";
$user = "root";
$pass = ""; // Contraseña vacía por defecto en XAMPP
$db = "tienda_db";

// Creamos la conexión.
$conn = new mysqli($host, $user, $pass, $db);

// Verificamos si hubo un error en la conexión.
if ($conn->connect_error) {
    // Si falla, detenemos todo y enviamos un error en formato JSON.
    http_response_code(500); // Internal Server Error
    echo json_encode(["success" => false, "error" => "Conexión a la base de datos fallida: " . $conn->connect_error]);
    exit(); // Detenemos la ejecución del script.
}

// Función para enviar respuestas JSON estandarizadas y salir.
function responder($success, $data_or_error_msg, $codigo_http = 200) {
    global $conn;
    http_response_code($codigo_http);
    if ($success) {
        echo json_encode(["success" => true, "data" => $data_or_error_msg]);
    } else {
        echo json_encode(["success" => false, "error" => $data_or_error_msg]);
    }
    $conn->close();
    exit();
}
?>