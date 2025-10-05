<?php
// productos.php - Controlador para las operaciones CRUD de productos.

// Incluimos nuestro archivo de conexión.
require_once 'db.php';

// Detectamos el método de la petición (GET, POST, PUT, DELETE).
$method = $_SERVER['REQUEST_METHOD'];

// Obtenemos los datos JSON enviados en el cuerpo de la petición.
$input = json_decode(file_get_contents('php://input'), true);

switch ($method) {
    case 'GET':
        // Si nos pasan un 'id' por la URL, buscamos un producto. Si no, todos.
        $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
        if ($id > 0) {
            $stmt = $conn->prepare("SELECT * FROM productos WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $resultado = $stmt->get_result()->fetch_assoc();
        } else {
            $resultado_query = $conn->query("SELECT * FROM productos ORDER BY id DESC");
            $resultado = $resultado_query->fetch_all(MYSQLI_ASSOC);
        }
        responder(true, $resultado);
        break;

    case 'POST':
        // Crear un nuevo producto.
        $stmt = $conn->prepare("INSERT INTO productos (nombre, precio, cantidad, imagen_url) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("sdis", $input['nombre'], $input['precio'], $input['cantidad'], $input['imagen_url']);
        if ($stmt->execute()) {
            responder(true, ["id" => $conn->insert_id, "mensaje" => "Producto creado con éxito"]);
        } else {
            responder(false, "Error al crear producto: " . $stmt->error, 500);
        }
        break;

    case 'PUT':
        // Actualizar un producto.
        $id = isset($input['id']) ? intval($input['id']) : 0;
        if ($id === 0) responder(false, "ID de producto no proporcionado", 400);

        $stmt = $conn->prepare("UPDATE productos SET nombre=?, precio=?, cantidad=?, imagen_url=? WHERE id=?");
        $stmt->bind_param("sdisi", $input['nombre'], $input['precio'], $input['cantidad'], $input['imagen_url'], $id);
        if ($stmt->execute()) {
            responder(true, ["mensaje" => "Producto actualizado con éxito"]);
        } else {
            responder(false, "Error al actualizar producto: " . $stmt->error, 500);
        }
        break;

    case 'DELETE':
        // Eliminar un producto.
        $id = isset($input['id']) ? intval($input['id']) : 0;
        if ($id === 0) responder(false, "ID de producto no proporcionado", 400);
        
        $stmt = $conn->prepare("DELETE FROM productos WHERE id = ?");
        $stmt->bind_param("i", $id);
        if ($stmt->execute()) {
            responder(true, ["mensaje" => "Producto eliminado con éxito"]);
        } else {
            responder(false, "Error al eliminar producto: " . $stmt->error, 500);
        }
        break;

    default:
        // Si se usa un método no soportado.
        responder(false, "Método no permitido", 405);
        break;
}
?>