<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8"); // Al inicio obligatorio
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/Database.php';
include_once '../models/Producto.php';

$database = new Database();
$db = $database->getConnection();
$producto = new Producto($db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        $stmt = $producto->leer();
        $num = $stmt->rowCount();

        if($num > 0) {
            $productos_arr = array();
            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $producto_item = array(
                    "id" => $id,
                    "nombre" => $nombre,
                    "descripcion" => $descripcion,
                    "precio" => $precio,
                    "stock" => $stock
                );
                array_push($productos_arr, $producto_item);
            }
            http_response_code(200);
            echo json_encode($productos_arr);
        } else {
            http_response_code(404);
            echo json_encode(array("message" => "No se encontraron productos."));
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        if(!empty($data->nombre) && !empty($data->precio) && !empty($data->stock)) {
            $producto->nombre = $data->nombre;
            $producto->descripcion = $data->descripcion ?? '';
            $producto->precio = $data->precio;
            $producto->stock = $data->stock;

            if($producto->crear()) {
                http_response_code(201);
                echo json_encode(array("success" => true, "message" => "Producto creado exitosamente."));
            } else {
                http_response_code(503);
                echo json_encode(array("success" => false, "message" => "No se pudo crear el producto."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("success" => false, "message" => "Datos incompletos."));
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        if(!empty($data->id) && !empty($data->nombre)) {
            $producto->id = $data->id;
            $producto->nombre = $data->nombre;
            $producto->descripcion = $data->descripcion ?? '';
            $producto->precio = $data->precio;
            $producto->stock = $data->stock;

            if($producto->actualizar()) {
                http_response_code(200);
                echo json_encode(array("success" => true, "message" => "Producto actualizado con éxito."));
            } else {
                http_response_code(503);
                echo json_encode(array("success" => false, "message" => "No se pudo actualizar el producto."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("success" => false, "message" => "Faltan datos clave para actualizar."));
        }
        break;

    case 'DELETE':
        // Leer el JSON enviado desde el cliente
        $data = json_decode(file_get_contents("php://input"));

        if (!empty($data) && !empty($data->id)) {
            $producto->id = $data->id;

            // Se asume que tu modelo Producto tiene el método eliminar()
            if ($producto->eliminar()) {
                http_response_code(200);
                echo json_encode(array("success" => true, "message" => "Producto eliminado con éxito."));
            } else {
                http_response_code(503);
                echo json_encode(array("success" => false, "message" => "No se pudo eliminar el producto en el servidor."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("success" => false, "message" => "Falta el ID para poder eliminar."));
        }
        break;
}
?>