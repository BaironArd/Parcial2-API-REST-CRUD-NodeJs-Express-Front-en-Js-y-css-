// Módulo de autenticación
// Maneja login, logout y verificación de sesión

import request from '../api/api.js'; // Módulo de requests HTTP

// Función para hacer login
export const login = async (usuario, password) => {
  try {
    const res = await request('/auth', 'POST', { usuario, password }); // Enviar credenciales a /auth

    if (res.data?.access_token) { // Si la respuesta incluye token
      localStorage.setItem("token", res.data.access_token); // Guardar token en localStorage
    }

    return res; // Retornar respuesta
  } catch (error) {
    throw error; // Re-lanzar error
  }
};

// Función para hacer logout
export const logout = () => {
  localStorage.removeItem("token"); // Remover token de localStorage
};

// Función para verificar si el usuario está logueado
export const isLoggedIn = () => {
  return !!localStorage.getItem("token"); // Retornar true si hay token
};