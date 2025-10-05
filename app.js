// --- CONFIGURACIÓN E INICIALIZACIÓN ---
// La URL donde vive nuestra API de PHP. Como está en la misma carpeta, solo ponemos el nombre.
const API_URL = 'api.php';

// Referencias a los elementos del HTML con los que vamos a interactuar.
const productList = document.getElementById('product-list');
const modal = document.getElementById('product-modal');
const modalTitle = document.getElementById('modal-title');
const productForm = document.getElementById('product-form');
const productIdInput = document.getElementById('product-id');

// Función que se ejecuta en cuanto carga la página para mostrar los productos.
document.addEventListener('DOMContentLoaded', fetchProducts);


// --- LÓGICA PRINCIPAL ---

// Función para obtener todos los productos de la API y mostrarlos.
async function fetchProducts() {
    // Usamos fetch para hacer una petición GET a nuestra API.
    const response = await fetch(API_URL);
    // Convertimos la respuesta JSON a un array de JavaScript.
    const products = await response.json();

    // Limpiamos la lista actual para no duplicar productos.
    productList.innerHTML = '';
    // Por cada producto en el array, creamos su tarjeta HTML.
    products.forEach(product => {
        const productCard = `
            <div class="product-card">
                <img src="${product.imagen_url || 'https://via.placeholder.com/400x200/FFC0CB/4B3E65?text=uwu'}" alt="${product.nombre}">
                <div class="product-info">
                    <h3>${product.nombre}</h3>
                    <div class="product-details">
                        <span>Precio: $${product.precio}</span>
                        <span>Stock: ${product.cantidad}</span>
                    </div>
                </div>
                <div class="product-actions">
                    <button class="action-btn" onclick="openModalForEdit(${product.id})">✏️ Editar</button>
                    <button class="action-btn delete" onclick="deleteProduct(${product.id})">🗑️ Eliminar</button>
                </div>
            </div>
        `;
        // Insertamos la tarjeta en el HTML.
        productList.innerHTML += productCard;
    });
}

// Función para guardar (crear o actualizar) un producto.
productForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Evita que la página se recargue.

    // Recogemos los datos del formulario.
    const id = productIdInput.value;
    const productData = {
        nombre: document.getElementById('nombre').value,
        precio: document.getElementById('precio').value,
        cantidad: document.getElementById('cantidad').value,
        imagen_url: document.getElementById('imagen_url').value
    };

    // Si hay un 'id', es una actualización (PUT). Si no, es una creación (POST).
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}?id=${id}` : API_URL;

    // Enviamos los datos a la API.
    await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
    });

    closeModal();
    fetchProducts(); // Recargamos la lista para ver los cambios.
});

// Función para eliminar un producto.
async function deleteProduct(id) {
    // Pedimos confirmación antes de borrar.
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        await fetch(`${API_URL}?id=${id}`, { method: 'DELETE' });
        fetchProducts(); // Recargamos la lista.
    }
}


// --- FUNCIONES DEL MODAL (VENTANA EMERGENTE) ---

// Abrir el modal para crear un nuevo producto.
document.getElementById('add-product-btn').addEventListener('click', () => {
    productForm.reset(); // Limpia el formulario.
    productIdInput.value = ''; // Se asegura de que no haya ID.
    modalTitle.textContent = 'Añadir Nuevo Producto';
    modal.style.display = 'block';
});

// Abrir el modal para editar un producto existente.
async function openModalForEdit(id) {
    // Obtenemos los datos del producto específico desde la API.
    const response = await fetch(`${API_URL}?id=${id}`);
    const products = await response.json();
    const product = products[0];

    // Llenamos el formulario con los datos del producto.
    productIdInput.value = product.id;
    document.getElementById('nombre').value = product.nombre;
    document.getElementById('precio').value = product.precio;
    document.getElementById('cantidad').value = product.cantidad;
    document.getElementById('imagen_url').value = product.imagen_url;

    modalTitle.textContent = 'Editar Producto';
    modal.style.display = 'block';
}

// Cerrar el modal.
function closeModal() {
    modal.style.display = 'none';
}
document.querySelector('.close-btn').addEventListener('click', closeModal);
window.addEventListener('click', (event) => {
    if (event.target == modal) {
        closeModal();
    }
});