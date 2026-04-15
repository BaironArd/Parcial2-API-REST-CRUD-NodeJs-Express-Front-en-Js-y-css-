// Archivo principal del frontend
// Maneja la lógica de la interfaz de usuario, eventos y coordinación entre módulos

import { login, logout, isLoggedIn } from './auth/auth.js'; // Módulo de autenticación
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from './products/products.js'; // Módulo de productos

let currentPage = 1; // Página actual de productos
let currentFilters = {}; // Filtros actuales aplicados
let allSubcategorias = new Set(); // Conjunto de subcategorías disponibles

// Función para mostrar/ocultar secciones de la UI
const showSection = (section) => {
  document.getElementById('login-section').style.display = section === 'login' ? 'block' : 'none';
  document.getElementById('products-section').style.display = section === 'products' ? 'block' : 'none';
};

// Función para mostrar mensajes de error temporales
const showError = (message) => {
  const errorDiv = document.getElementById('error-message');
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';
  setTimeout(() => errorDiv.style.display = 'none', 5000); // Ocultar después de 5 segundos
};

// Función para mostrar/ocultar indicador de carga
const showLoading = (show) => {
  document.getElementById('loading').style.display = show ? 'block' : 'none';
  document.getElementById('products-table').style.display = show ? 'none' : 'table';
};

// Función para cargar productos desde la API con paginación y filtros
const loadProducts = async (page = 1, filters = {}) => {
  try {
    showLoading(true); // Mostrar loading
    const params = { page, limit: 10, ...filters }; // Parámetros de consulta
    const res = await getProducts(params); // Llamar a la API
    renderProducts(res.data.data); // Renderizar productos
    renderPagination(res.data.pagination); // Renderizar paginación
    document.getElementById('error-message').style.display = 'none'; // Ocultar errores previos
  } catch (error) {
    if (error.error?.code === 401 || error.error?.code === 403) { // Si no autorizado
      logout(); // Cerrar sesión
      showSection('login'); // Mostrar login
      showError(error.error.message || 'Sesión expirada');
    } else {
      showError(error.error?.message || 'Error al cargar productos');
    }
  } finally {
    showLoading(false); // Ocultar loading
  }
};

// Función para renderizar la lista de productos en la tabla
const renderProducts = (products) => {
  const tbody = document.getElementById('products-tbody');
  tbody.innerHTML = ''; // Limpiar tabla

  allSubcategorias.clear(); // Limpiar subcategorías
  products.forEach(product => {
    allSubcategorias.add(product.subcategoria); // Agregar subcategoría al conjunto
    const row = document.createElement('tr'); // Crear fila de tabla
    row.innerHTML = `
      <td>${product.nombre}</td>
      <td>${product.descripcion}</td>
      <td>${product.subcategoria}</td>
      <td>${product.precio}</td>
      <td>${product.precioxcantidad}</td>
      <td>${product.estado}</td>
      <td>
        <button class="btn btn-sm btn-warning edit-btn" data-id="${product.id}">Editar</button>
        <button class="btn btn-sm btn-danger delete-btn" data-id="${product.id}">Eliminar</button>
      </td>
    `;
    tbody.appendChild(row); // Agregar fila a la tabla
  });

  updateSubcategoriaFilter(); // Actualizar filtro de subcategorías
};

// Función para actualizar el select de filtro de subcategorías
const updateSubcategoriaFilter = () => {
  const select = document.getElementById('filter-subcategoria');
  select.innerHTML = '<option value="">Todas las subcategorías</option>'; // Opción por defecto
  allSubcategorias.forEach(sub => {
    const option = document.createElement('option');
    option.value = sub;
    option.textContent = sub;
    select.appendChild(option); // Agregar opción por cada subcategoría
  });
};

// Función para renderizar la información de paginación
const renderPagination = (pagination) => {
  const nav = document.getElementById('pagination-nav');
  const info = document.getElementById('page-info');
  const prev = document.getElementById('prev-page');
  const next = document.getElementById('next-page');

  info.textContent = `Página ${pagination.page} de ${pagination.totalPages} — ${pagination.total} productos`; // Info de página

  prev.classList.toggle('disabled', pagination.page === 1); // Deshabilitar anterior si es primera página
  next.classList.toggle('disabled', pagination.page === pagination.totalPages); // Deshabilitar siguiente si es última

  nav.style.display = pagination.totalPages > 1 ? 'block' : 'none'; // Mostrar navegación si hay más de una página
};

// Función para abrir el modal de producto (crear o editar)
const openProductModal = async (id = null) => {
  const form = document.getElementById('product-form');
  const title = document.getElementById('modal-title');
  const saveBtn = document.getElementById('save-btn');

  form.reset(); // Limpiar formulario
  form.classList.remove('was-validated'); // Remover validación previa

  if (id) { // Si es editar
    try {
      const res = await getProductById(id); // Obtener producto por ID
      const product = res.data;
      title.textContent = 'Editar Producto'; // Cambiar título
      // Llenar campos con datos del producto
      document.getElementById('nombre').value = product.nombre;
      document.getElementById('descripcion').value = product.descripcion;
      document.getElementById('subcategoria').value = product.subcategoria;
      document.getElementById('precio').value = product.precio;
      document.getElementById('precioxcantidad').value = product.precioxcantidad;
      document.getElementById('estado').value = product.estado;
      saveBtn.dataset.id = product.id; // Guardar ID en el botón
    } catch (error) {
      showError('Error al cargar producto');
      return;
    }
  } else { // Si es crear
    title.textContent = 'Crear Producto';
    delete saveBtn.dataset.id; // Remover ID
  }

  const modal = new bootstrap.Modal(document.getElementById('product-modal'));
  modal.show(); // Mostrar modal
};

// Función para validar el formulario de producto
const validateForm = () => {
  const form = document.getElementById('product-form');
  const precio = parseFloat(document.getElementById('precio').value);
  const precioxcantidad = parseFloat(document.getElementById('precioxcantidad').value);

  let isValid = form.checkValidity(); // Validación HTML5 básica

  // Validación personalizada para precios positivos
  if (precio <= 0) {
    document.getElementById('precio').setCustomValidity('Debe ser positivo');
    isValid = false;
  } else {
    document.getElementById('precio').setCustomValidity('');
  }

  if (precioxcantidad <= 0) {
    document.getElementById('precioxcantidad').setCustomValidity('Debe ser positivo');
    isValid = false;
  } else {
    document.getElementById('precioxcantidad').setCustomValidity('');
  }

  form.classList.add('was-validated'); // Marcar como validado
  return isValid;
};

// Función para guardar producto (crear o actualizar)
const saveProduct = async () => {
  if (!validateForm()) return; // Si no es válido, salir

  const data = { // Recopilar datos del formulario
    nombre: document.getElementById('nombre').value,
    descripcion: document.getElementById('descripcion').value,
    subcategoria: document.getElementById('subcategoria').value,
    precio: parseFloat(document.getElementById('precio').value),
    precioxcantidad: parseFloat(document.getElementById('precioxcantidad').value),
    estado: document.getElementById('estado').value
  };

  try {
    const saveBtn = document.getElementById('save-btn');
    if (saveBtn.dataset.id) { // Si tiene ID, es actualizar
      await updateProduct(saveBtn.dataset.id, data);
    } else { // Si no, es crear
      await createProduct(data);
    }
    bootstrap.Modal.getInstance(document.getElementById('product-modal')).hide(); // Cerrar modal
    loadProducts(currentPage, currentFilters); // Recargar productos
  } catch (error) {
    showError(error.error?.message || 'Error al guardar producto');
  }
};

// Función para manejar eliminación de producto
const deleteProductHandler = async (id) => {
  if (!confirm('¿Estás seguro de eliminar este producto?')) return; // Confirmación

  try {
    await deleteProduct(id); // Eliminar producto
    loadProducts(currentPage, currentFilters); // Recargar productos
  } catch (error) {
    showError(error.error?.message || 'Error al eliminar producto');
  }
};

// Event listeners - se ejecutan cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
  if (isLoggedIn()) { // Si ya está logueado
    showSection('products'); // Mostrar productos
    loadProducts(); // Cargar productos
  } else {
    showSection('login'); // Mostrar login
  }

  // Evento de submit del formulario de login
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevenir recarga de página
    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;

    try {
      await login(usuario, password); // Intentar login
      showSection('products'); // Mostrar productos si exitoso
      loadProducts();
    } catch (error) {
      document.getElementById('login-error').textContent = error.error?.message || 'Error de login'; // Mostrar error
      document.getElementById('login-error').style.display = 'block';
    }
  });

  // Evento de logout
  document.getElementById('logout-btn').addEventListener('click', () => {
    logout(); // Cerrar sesión
    showSection('login'); // Mostrar login
  });

  // Evento para crear producto
  document.getElementById('create-btn').addEventListener('click', () => openProductModal());

  // Evento para editar producto (delegación de eventos)
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn')) {
      const id = e.target.dataset.id;
      openProductModal(id); // Abrir modal con ID
    }
  });

  // Evento para eliminar producto (delegación de eventos)
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
      const id = e.target.dataset.id;
      deleteProductHandler(id); // Eliminar producto
    }
  });

  // Evento para aplicar filtros
  document.getElementById('filter-btn').addEventListener('click', () => {
    currentFilters = { // Recopilar filtros
      nombre: document.getElementById('search-nombre').value,
      subcategoria: document.getElementById('filter-subcategoria').value,
      estado: document.getElementById('filter-estado').value
    };
    currentPage = 1; // Resetear a primera página
    loadProducts(currentPage, currentFilters); // Cargar con filtros
  });

  // Evento para página anterior
  document.getElementById('prev-page').addEventListener('click', (e) => {
    e.preventDefault();
    if (currentPage > 1) {
      currentPage--; // Decrementar página
      loadProducts(currentPage, currentFilters);
    }
  });

  // Evento para página siguiente
  document.getElementById('next-page').addEventListener('click', (e) => {
    e.preventDefault();
    currentPage++; // Incrementar página
    loadProducts(currentPage, currentFilters);
  });

  // Evento de submit del formulario de producto
  document.getElementById('product-form').addEventListener('submit', (e) => {
    e.preventDefault(); // Prevenir recarga
    saveProduct(); // Guardar producto
  });
});