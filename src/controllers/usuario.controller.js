const usuarioService = require('../services/usuario.service');

async function listarUsuarios(req, res) {
  try {
    const { ciudad, nombre, resumen } = req.query;
    let usuarios = await usuarioService.fetchUsuarios();

    // Filtro por ciudad
    if (ciudad) {
      usuarios = usuarioService.filtrarPorCiudad(usuarios, ciudad);
    }

    // Filtro por nombre
    if (nombre) {
      usuarios = usuarioService.filtrarPorNombre(usuarios, nombre);
    }

    // Transformación: solo mostrar resumen
    if (resumen === 'true') {
      usuarios = usuarioService.transformarResumen(usuarios);
    }

    res.json({
      total: usuarios.length,
      filtros: { ciudad: ciudad || null, nombre: nombre || null, resumen: resumen === 'true' },
      usuarios,
    });
  } catch (error) {
    console.error('Error al consumir API externa:', error.message);
    res.status(502).json({ error: 'No se pudo obtener datos de la API externa' });
  }
}

module.exports = { listarUsuarios };
