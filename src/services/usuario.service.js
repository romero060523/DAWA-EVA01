process.env.NODE_TLS_REJECT_UNAUTHORIZED = 0;

const axios = require('axios');

const API_URL = 'https://jsonplaceholder.typicode.com/users';

async function fetchUsuarios() {
  const response = await axios.get(API_URL);
  return response.data;
}

// Procesamiento 1: Filtrar por ciudad
function filtrarPorCiudad(usuarios, ciudad) {
  if (!ciudad) return usuarios;
  return usuarios.filter(u =>
    u.address.city.toLowerCase().includes(ciudad.toLowerCase())
  );
}

// Procesamiento 2: Transformar - solo nombre y email
function transformarResumen(usuarios) {
  return usuarios.map(u => ({
    id: u.id,
    nombre: u.name,
    email: u.email,
    ciudad: u.address.city,
  }));
}

// Procesamiento 3: Filtrar por nombre
function filtrarPorNombre(usuarios, nombre) {
  if (!nombre) return usuarios;
  return usuarios.filter(u =>
    u.name.toLowerCase().includes(nombre.toLowerCase())
  );
}

module.exports = { fetchUsuarios, filtrarPorCiudad, transformarResumen, filtrarPorNombre };
