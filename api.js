// api.js - Cliente centralizado para comunicarse con el backend de PHP.
import axios from "axios";
import Constants from "expo-constants";

// URL base de la API. Se intenta detectar la IP local para facilitar el desarrollo con Expo Go.
let API_URL = "http://10.1.173.187/tienda"; 

try {
  const debuggerHost = Constants.expoConfig?.hostUri;
  if (debuggerHost) {
    const ip = debuggerHost.split(":").shift();
    API_URL = `http://${ip}/tienda`;
    console.log("✅ IP de desarrollo detectada:", API_URL);
  }
} catch (e) {
  console.warn("⚠️ No se pudo obtener la IP de Expo, usando valor por defecto:", API_URL);
}

// Creamos una instancia de Axios con la configuración base.
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 segundos de espera máxima
  headers: { "Content-Type": "application/json" },
});

// --- Funciones para interactuar con productos.php ---

// Obtener todos los productos
export const obtenerProductos = async () => {
  try {
    const { data } = await api.get("/productos.php");
    return data.success ? data.data : [];
  } catch (error) {
    console.error("❌ Error al obtener productos:", error.message);
    return []; // Devuelve un array vacío en caso de error.
  }
};

// Crear un nuevo producto
export const crearProducto = async (producto) => {
  try {
    const { data } = await api.post("/productos.php", producto);
    return data;
  } catch (error) {
    console.error("❌ Error al crear producto:", error.message);
    return { success: false, error: "No se pudo conectar con el servidor." };
  }
};

// Actualizar un producto existente
export const actualizarProducto = async (id, producto) => {
  try {
    // El ID va en el objeto que se envía a la API en el cuerpo de la petición.
    const { data } = await api.put("/productos.php", { id, ...producto });
    return data;
  } catch (error) {
    console.error("❌ Error al actualizar producto:", error.message);
    return { success: false, error: "No se pudo conectar con el servidor." };
  }
};

// Eliminar un producto
export const eliminarProducto = async (id) => {
  try {
    // Con Axios, para enviar un cuerpo en una petición DELETE, se hace así.
    const { data } = await api.delete("/productos.php", { data: { id } });
    return data;
  } catch (error) {
    console.error("❌ Error al eliminar producto:", error.message);
    return { success: false, error: "No se pudo conectar con el servidor." };
  }
};