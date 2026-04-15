// Tests para rutas de autenticación
// Verifica el funcionamiento correcto del login

const request = require('supertest'); // Librería para hacer requests HTTP en tests
const app = require('../app'); // Aplicación Express para testing

describe('Auth Routes', () => { // Grupo de tests para autenticación
  it('should login with valid credentials', async () => { // Test login exitoso
    const response = await request(app)
      .post('/api/auth') // Hacer POST a /api/auth
      .send({ usuario: 'admin', password: 'admin123' }); // Enviar credenciales válidas

    expect(response.status).toBe(200); // Esperar status 200
    expect(response.body.data).toHaveProperty('access_token'); // Verificar que retorne token
  });

  it('should fail with invalid credentials', async () => { // Test login fallido
    const response = await request(app)
      .post('/api/auth') // Hacer POST a /api/auth
      .send({ usuario: 'admin', password: 'wrong' }); // Enviar credenciales inválidas

    expect(response.status).toBe(401); // Esperar status 401
    expect(response.body.error.message).toBe('Usuario o contraseña incorrectos'); // Verificar mensaje de error
  });
});