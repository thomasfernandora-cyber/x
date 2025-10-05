<?php
// MODO DETECTIVE: Estas dos líneas son cruciales. Obligan a PHP a mostrar el error exacto.
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Cabeceras para permitir el acceso desde el frontend (CORS).
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");
header("Content-Type: application/json; charset=UTF-8");

// --- Conexión a la Base de Datos ---
$host = 'localhost';
$db_user = 'root';
$db_pass = ''; // Contraseña vacía para XAMPP
$db_name = 'tienda_db';

$conexion = new mysqli($host, $db_user, $db_pass, $db_name);

// Verificamos si la conexión falló y enviamos un error claro.
if ($conexion->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Conexión fallida: " . $conexion->connect_error]);
    exit();
}

// --- Lógica de la API ---
$method = $_SERVER['REQUEST_METHOD'];

// La lógica para GET (obtener productos)
if ($method === 'GET') {
    $sql = "SELECT * FROM productos ORDER BY id DESC";
    $resultado_query = $conexion->query($sql);

    // Verificamos si la consulta SQL falló.
    if ($resultado_query === false) {
        http_response_code(500);
        echo json_encode(["error" => "Error en la consulta SQL: " . $conexion->error]);
        exit();
    }

    $productos = [];
    while ($fila = $resultado_query->fetch_assoc()) {
        $productos[] = $fila;
    }

    // Devolvemos los productos en formato JSON.
    echo json_encode($productos);
    
} else {
    // Aquí iría la lógica para POST, PUT, DELETE...
    // Si la petición no es GET, simplemente devolvemos un array vacío por ahora.
    echo json_encode([]);
}

// Cerramos la conexión.
$conexion->close();
?>