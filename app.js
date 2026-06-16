const URL_API = 'api/productos.php';

// Eventos principales
document.addEventListener('DOMContentLoaded', ListarProductos);
document.getElementById('productoForm').addEventListener('submit', guardarProducto);

// =========================================================================
// 1. OBTENER Y LISTAR PRODUCTOS (GET)
// =========================================================================
async function ListarProductos() {
    try {
        const respuesta = await fetch(URL_API, { method: 'GET' });
        
        if (!respuesta.ok) {
            throw new Error('Error al obtener la lista de productos');
        }

        const productos = await respuesta.json();
        const tbody = document.getElementById('tablaProductosBody');
        
        if (!tbody) {
            console.error("No se encontró el elemento 'tablaProductosBody' en el HTML.");
            return;
        }
        
        tbody.innerHTML = ''; // Limpiamos la tabla antes de rellenar

        productos.forEach(producto => {
            tbody.innerHTML += `
                <tr>
                    <td>${producto.id}</td>
                    <td>${producto.nombre}</td>
                    <td>${producto.descripcion ? producto.descripcion : ''}</td>
                    <td>B/. ${parseFloat(producto.precio).toFixed(2)}</td>
                    <td>${producto.stock}</td>
                    <td>
                        <button class="btn-edit" onclick="buscarProducto(${producto.id})">
                            Editar
                        </button>
                        
                        <button class="btn-delete" onclick="confirmarEliminar(${producto.id})">
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        console.error('Error al listar productos:', error);
    }
}

// =========================================================================
// 2. GUARDAR O EDITAR PRODUCTO (POST / PUT)
// =========================================================================
async function guardarProducto(e) {
    e.preventDefault();

    const id = document.getElementById('productoId').value;
    const nombre = document.getElementById('nombre').value;
    const descripcion = document.getElementById('descripcion').value;
    const precio = document.getElementById('precio').value;
    const stock = document.getElementById('stock').value;

    const productoData = { nombre, descripcion, precio, stock };
    let metodoHTTP = 'POST';

    if (id) {
        productoData.id = id;
        metodoHTTP = 'PUT';
    }

    try {
        const respuesta = await fetch(URL_API, {
            method: metodoHTTP,
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify(productoData)
        });

        const resultado = await respuesta.json();
        
        if (resultado.success) {
            // Usamos SweetAlert2 para mantener la consistencia visual en las alertas
            Swal.fire('¡Éxito!', resultado.message, 'success');
            
            // Limpiar formulario y restablecer estados
            document.getElementById('productoForm').reset();
            document.getElementById('productoId').value = '';
            
            const btnGuardar = document.getElementById('btnGuardar');
            btnGuardar.textContent = 'Guardar Producto';
            btnGuardar.style.backgroundColor = "#cba6f7"; // Retorna a tu color morado
            btnGuardar.style.color = "#11111b";

            // Refrescamos la tabla con la función unificada
            ListarProductos();
        } else {
            Swal.fire('Error', resultado.message, 'error');
        }
    } catch (error) {
        console.error('Error al procesar la solicitud:', error);
        Swal.fire('Error', 'No se pudo procesar la solicitud en el servidor.', 'error');
    }
}

// =========================================================================
// 3. BUSCAR UN PRODUCTO POR ID PARA EDITAR (GET POR ID / LOCALFIND)
// =========================================================================
async function buscarProducto(id) {
    try {
        // Hacemos la consulta a la API REST
        const response = await fetch(URL_API, { method: 'GET' });

        if (!response.ok) {
            throw new Error('No se pudo obtener el detalle del producto.');
        }

        const datos = await response.json();
        // Buscamos el producto específico dentro de la respuesta
        const prod = datos.find(p => p.id == id);

        if (prod) {
            // Pasamos los datos del producto a los inputs de tu formulario
            document.getElementById('productoId').value = prod.id;
            document.getElementById('nombre').value = prod.nombre;
            document.getElementById('descripcion').value = prod.descripcion ? prod.descripcion : '';
            document.getElementById('precio').value = prod.precio;
            document.getElementById('stock').value = prod.stock;

            // Cambiamos el estilo del botón guardar al modo edición
            const btnGuardar = document.getElementById('btnGuardar');
            if (btnGuardar) {
                btnGuardar.textContent = "Actualizar Producto";
                btnGuardar.style.backgroundColor = "#f9e2af"; // Color amarillo pastel de edición
                btnGuardar.style.color = "#11111b";
            }
            
            // Desplazamiento suave al formulario
            document.getElementById('productoForm').scrollIntoView({ behavior: 'smooth' });
        } else {
            Swal.fire('Error', 'No se encontraron los datos del producto.', 'error');
        }

    } catch (error) {
        console.error('Error en buscarProducto:', error);
        Swal.fire('Error', 'No se pudo cargar la información del producto.', 'error');
    }
}

// =========================================================================
// 4. CONFIRMAR Y ELIMINAR PRODUCTO (DELETE)
// =========================================================================
async function confirmarEliminar(id) {
    Swal.fire({
        title: '¿Está seguro de eliminar este producto?',
        text: "Esta acción no se puede revertir.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#f38ba8', // Color rosado/rojo de tu paleta
        cancelButtonColor: '#45475a',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                // Enfoque REST limpio: método DELETE y JSON en el body
                const response = await fetch(URL_API, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json; charset=UTF-8'
                    },
                    body: JSON.stringify({ id: id })
                });

                if (!response.ok) throw new Error('Error en la red.');

                const data = await response.json();

                if (data.success) {
                    Swal.fire('¡Eliminado!', data.message, 'success');
                    ListarProductos(); // Refresca la tabla automáticamente sin perder botones
                } else {
                    Swal.fire('Error', data.message, 'error');
                }
            } catch (error) {
                console.error('Error:', error);
                Swal.fire('Error', 'No se pudo comunicar con el servidor.', 'error');
            }
        }
    });
}