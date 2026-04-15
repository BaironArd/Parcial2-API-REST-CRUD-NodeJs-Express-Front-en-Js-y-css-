# Frontend CRUD Productos

Aplicación frontend en JavaScript vanilla que consume la API REST de productos con autenticación JWT. Proporciona una interfaz de usuario completa para gestionar el catálogo de productos.

## 🚀 Características

- **Login Seguro**: Autenticación con usuarios precargados y manejo de tokens JWT.
- **Lista de Productos**: Tabla interactiva con productos, filtros y paginación.
- **CRUD Completo**: Crear, editar y eliminar productos con validaciones en tiempo real.
- **Interfaz Responsiva**: Diseño moderno y adaptable con Bootstrap 5.
- **Manejo de Errores**: Mensajes informativos y redirección automática en caso de errores.
- **Experiencia de Usuario**: Loading states, confirmaciones y feedback visual.

## 🛠 Tecnologías

- **JavaScript (ES6+)** - Lógica de aplicación y módulos
- **HTML5** - Estructura semántica
- **CSS3** - Estilos personalizados
- **Bootstrap 5** - Framework CSS responsivo
- **Fetch API** - Comunicación asíncrona con la API

## 📋 Requisitos Previos

- Navegador web moderno con soporte ES6+
- Backend API corriendo (ver [Backend README](../backend/README.md))

## 🚀 Instalación y Ejecución

### 1. Preparar el Backend
Asegúrate de que el backend esté ejecutándose en `http://localhost:3000`:
```bash
cd ../backend
npm start
```

### 2. Ejecutar el Frontend
No requiere instalación adicional. Simplemente abre el archivo en tu navegador:

```bash
# Desde el directorio raíz del proyecto
start frontend/public/index.html
```

O abre manualmente `frontend/public/index.html` en tu navegador web.

## 📖 Uso

### Inicio de Sesión
1. Ingresa con uno de los usuarios precargados
2. La aplicación automáticamente te redirigirá a la sección de productos

### Gestión de Productos
- **Ver Productos**: Lista paginada con información completa
- **Filtrar**: Por nombre, subcategoría y estado
- **Crear**: Botón "Crear Producto" abre modal con formulario
- **Editar**: Botón "Editar" en cada fila carga datos en modal
- **Eliminar**: Botón "Eliminar" con confirmación

### Navegación
- **Paginación**: Controles para navegar entre páginas
- **Filtros**: Aplicar múltiples filtros simultáneamente
- **Logout**: Cerrar sesión y volver al login

## 🔐 Usuarios de Prueba

| Usuario    | Contraseña | Estado  | Descripción |
|------------|------------|---------|-------------|
| admin      | admin123   | activo  | Usuario administrador |
| estudiante | est2025    | activo  | Usuario estudiante |
| inactivo   | noactivo1  | inactivo| Usuario inactivo (no puede acceder) |

## 📁 Estructura del Proyecto

```
frontend/
├── public/
│   └── index.html           # Página principal con toda la UI
├── src/
│   ├── js/
│   │   ├── main.js         # Lógica principal y eventos
│   │   ├── api/
│   │   │   └── api.js      # Wrapper para requests HTTP
│   │   ├── auth/
│   │   │   └── auth.js     # Funciones de autenticación
│   │   └── products/
│   │       └── products.js # Funciones CRUD de productos
│   └── css/
│       └── styles.css      # Estilos personalizados
└── README.md
```

## 🔧 Funcionalidades Técnicas

### Autenticación
- Almacenamiento seguro de tokens en localStorage
- Verificación automática de sesión al cargar
- Logout con limpieza de datos

### Gestión de Estado
- Estado global para paginación y filtros
- Actualización dinámica de UI
- Manejo de errores consistente

### Validaciones
- Validación HTML5 nativa
- Validaciones personalizadas para números positivos
- Feedback visual en tiempo real

### Comunicación API
- Requests HTTP con Fetch API
- Manejo automático de headers de autorización
- Parsing consistente de respuestas y errores

## 🎨 Personalización

### Estilos
Los estilos se pueden modificar en `src/css/styles.css`:
- Variables CSS para colores y fuentes
- Clases Bootstrap personalizadas
- Responsive design

### Funcionalidad
La lógica se puede extender en los módulos JS:
- `main.js`: Eventos y UI
- `api.js`: Comunicación con backend
- `auth.js`: Autenticación
- `products.js`: Operaciones CRUD

## 🐛 Solución de Problemas

### Error de CORS
Asegúrate de que el backend tenga CORS habilitado y esté corriendo en el puerto correcto.

### Token Expirado
La aplicación maneja automáticamente tokens expirados y redirige al login.

### Problemas de Conexión
Verifica que la URL de la API en `api.js` coincida con la del backend.

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Realiza tus cambios
4. Testea thoroughly
5. Commit (`git commit -am 'Agrega nueva funcionalidad'`)
6. Push (`git push origin feature/nueva-funcionalidad`)
7. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo LICENSE en la raíz del proyecto para más detalles.

## 🔗 Enlaces Relacionados

- [Backend API](../backend/README.md) - Documentación del API REST
- [Proyecto Principal](../README.md) - Información general del proyecto