// Módulo de API
// Wrapper para hacer requests HTTP a la API backend

const API_URL = "http://localhost:3000/api"; // URL base de la API

// Función para hacer requests HTTP genéricos
const request = async (endpoint, method = "GET", body = null) => {
  const token = localStorage.getItem("token"); // Obtener token de localStorage

  const headers = {
    "Content-Type": "application/json" // Header para JSON
  };

  if (token) { // Si hay token, agregarlo al header
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config = { // Configuración de fetch
    method, // Método HTTP
    headers // Headers
  };

  if (body) { // Si hay body, convertir a JSON
    config.body = JSON.stringify(body);
  }

  const res = await fetch(API_URL + endpoint, config); // Hacer request

  const data = await res.json(); // Parsear respuesta JSON

  if (!res.ok) { // Si no es ok, lanzar error
    throw data;
  }

  return data; // Retornar datos
};

export default request; // Exportar función request