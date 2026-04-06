const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../../data/items.json');

// Asegura que el archivo exista
function ensureFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

function readItems() {
  ensureFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeItems(items) {
  ensureFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

function getAll() {
  return readItems();
}

function getById(id) {
  const items = readItems();
  return items.find(item => item.id === parseInt(id)) || null;
}

function create(data) {
  const items = readItems();
  const newItem = {
    id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1,
    nombre: data.nombre,
    descripcion: data.descripcion,
    precio: data.precio || null,
    categoria: data.categoria || null,
    creadoEn: new Date().toISOString(),
  };
  items.push(newItem);
  writeItems(items);
  return newItem;
}

function update(id, data) {
  const items = readItems();
  const index = items.findIndex(item => item.id === parseInt(id));
  if (index === -1) return null;
  items[index] = {
    ...items[index],
    nombre: data.nombre ?? items[index].nombre,
    descripcion: data.descripcion ?? items[index].descripcion,
    precio: data.precio ?? items[index].precio,
    categoria: data.categoria ?? items[index].categoria,
    actualizadoEn: new Date().toISOString(),
  };
  writeItems(items);
  return items[index];
}

function remove(id) {
  const items = readItems();
  const index = items.findIndex(item => item.id === parseInt(id));
  if (index === -1) return null;
  const removed = items.splice(index, 1)[0];
  writeItems(items);
  return removed;
}

module.exports = { getAll, getById, create, update, remove };
