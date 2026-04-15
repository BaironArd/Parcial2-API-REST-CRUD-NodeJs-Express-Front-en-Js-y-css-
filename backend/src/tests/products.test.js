// Tests para rutas de productos
// Verifica el funcionamiento correcto de las operaciones CRUD de productos

const request = require('supertest'); // Librería para requests HTTP en tests
const app = require('../app'); // Aplicación Express para testing

describe('Products Routes', () => { // Grupo de tests para productos
  let token; // Variable para almacenar el token de autenticación

  beforeAll(async () => { // Antes de todos los tests, obtener token
    const response = await request(app)
      .post('/api/auth') // Login para obtener token
      .send({ usuario: 'admin', password: 'admin123' });
    token = response.body.data.access_token; // Guardar token
  });

  it('should get all products', async () => { // Test obtener todos los productos
    const response = await request(app)
      .get('/api/productos') // GET a /api/productos
      .set('Authorization', `Bearer ${token}`); // Incluir token en header

    expect(response.status).toBe(200); // Esperar status 200
    expect(response.body.data).toHaveProperty('data'); // Verificar que tenga lista de productos
    expect(response.body.data).toHaveProperty('pagination'); // Verificar paginación
  });

  it('should create a product', async () => { // Test crear producto
    const response = await request(app)
      .post('/api/productos') // POST a /api/productos
      .set('Authorization', `Bearer ${token}`) // Incluir token
      .send({ // Enviar datos del producto
        nombre: 'Producto Test',
        descripcion: 'Descripción test',
        subcategoria: 'test',
        precio: 100,
        precioxcantidad: 10,
        estado: 'activo'
      });

    expect(response.status).toBe(201); // Esperar status 201 (creado)
    expect(response.body.data).toHaveProperty('id'); // Verificar que retorne ID
  });
});