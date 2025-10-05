-- Paso 1: Crear la base de datos si no existe.
-- Esto asegura que tengamos un espacio limpio y dedicado para nuestra aplicación.
CREATE DATABASE IF NOT EXISTS tienda_db;

-- Paso 2: Seleccionar la base de datos que acabamos de crear.
-- Todas las siguientes instrucciones se ejecutarán dentro de 'tienda_db'.
USE tienda_db;

-- Paso 3: Crear la tabla de productos.
-- Esta es la estructura que define qué información guardaremos para cada producto.
CREATE TABLE IF NOT EXISTS productos (
    -- 'id': Un número único para cada producto. Es la clave primaria y se incrementa solo.
    id INT AUTO_INCREMENT PRIMARY KEY,
    
    -- 'nombre': El nombre del producto, no puede estar vacío.
    nombre VARCHAR(255) NOT NULL,
    
    -- 'precio': El costo del producto, con espacio para dos decimales.
    precio DECIMAL(10, 2) NOT NULL,
    
    -- 'cantidad': El número de unidades en stock.
    cantidad INT NOT NULL,
    
    -- 'imagen_url': La dirección web de una imagen para el producto.
    -- La haremos opcional para que puedas agregar productos sin necesidad de una foto.
    imagen_url VARCHAR(2083)
);

-- (Opcional) Insertar algunos datos de ejemplo para que la app no empiece vacía.
INSERT INTO productos (nombre, precio, cantidad, imagen_url) VALUES
('Teclado Mecánico RGB', 89.99, 15, 'https://i.blogs.es/93551d/razer-blackwidow-v3-pro/1366_2000.jpeg'),
('Mouse Gamer Inalámbrico', 49.50, 30, 'https://resource.logitechg.com/w_692,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/g502x-plus/gallery/g502x-plus-gallery-1-white.png?v=1'),
('Monitor Curvo 27"', 299.99, 10, 'https://www.samsung.com/co/monitors/gaming/odyssey-g5-27-inch-144hz-1ms-curved-lc27g55tqwlxzl/LC27G55TQWLXZL_001_Front_Black.jpg');