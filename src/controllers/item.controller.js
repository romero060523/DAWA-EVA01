const itemModel = require('../models/item.model');

function listarItems(req, res) {
  const items = itemModel.getAll();
  res.json({ total: items.length, items });
}

function obtenerItem(req, res) {
  const item = itemModel.getById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Item no encontrado' });
  res.json(item);
}

function crearItem(req, res) {
  const { nombre, descripcion } = req.body;

  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    return res.status(400).json({ error: 'El campo "nombre" es obligatorio y debe ser texto' });
  }
  if (!descripcion || typeof descripcion !== 'string' || descripcion.trim() === '') {
    return res.status(400).json({ error: 'El campo "descripcion" es obligatorio y debe ser texto' });
  }

  const nuevoItem = itemModel.create(req.body);
  res.status(201).json({ mensaje: 'Item creado exitosamente', item: nuevoItem });
}

function actualizarItem(req, res) {
  const { nombre, descripcion } = req.body;

  if (nombre !== undefined && (typeof nombre !== 'string' || nombre.trim() === '')) {
    return res.status(400).json({ error: 'El campo "nombre" debe ser texto no vacío' });
  }
  if (descripcion !== undefined && (typeof descripcion !== 'string' || descripcion.trim() === '')) {
    return res.status(400).json({ error: 'El campo "descripcion" debe ser texto no vacío' });
  }

  const actualizado = itemModel.update(req.params.id, req.body);
  if (!actualizado) return res.status(404).json({ error: 'Item no encontrado' });
  res.json({ mensaje: 'Item actualizado', item: actualizado });
}

function eliminarItem(req, res) {
  const eliminado = itemModel.remove(req.params.id);
  if (!eliminado) return res.status(404).json({ error: 'Item no encontrado' });
  res.json({ mensaje: 'Item eliminado', item: eliminado });
}

module.exports = { listarItems, obtenerItem, crearItem, actualizarItem, eliminarItem };
