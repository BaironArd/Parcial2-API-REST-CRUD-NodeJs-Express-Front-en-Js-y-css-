// Archivo para iniciar el servidor Express
// Aquí se configura el puerto y se pone el servidor a escuchar

const app = require('./app'); // Importar la aplicación configurada desde app.js
const { PORT } = require('./config/env'); // Obtener el puerto desde la configuración de entorno

// Iniciar el servidor en el puerto especificado
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});