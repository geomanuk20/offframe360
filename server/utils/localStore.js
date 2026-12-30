import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

let memoryDb = null;

function ensureDb() {
  if (memoryDb) return memoryDb;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(DB_FILE)) {
    try {
      memoryDb = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
      return memoryDb;
    } catch {
      memoryDb = {};
    }
  } else {
    memoryDb = {};
  }
  return memoryDb;
}

function persist() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(memoryDb, null, 2));
}

export function generateId() {
  return crypto.randomBytes(12).toString('hex');
}

function matchesFilter(doc, filter = {}) {
  return Object.entries(filter).every(([key, val]) => {
    if (val === undefined) return true;
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      if (val.$in) return val.$in.includes(doc[key]);
      return true;
    }
    return String(doc[key]) === String(val);
  });
}

export const localStore = {
  getCollection(name) {
    const db = ensureDb();
    if (!db[name]) db[name] = [];
    return db[name];
  },

  find(name, filter = {}) {
    const col = this.getCollection(name);
    return col.filter((item) => matchesFilter(item, filter));
  },

  findOne(name, filter = {}) {
    const col = this.getCollection(name);
    return col.find((item) => matchesFilter(item, filter)) || null;
  },

  findById(name, id) {
    return this.findOne(name, { _id: id });
  },

  insertOne(name, doc) {
    const col = this.getCollection(name);
    const now = new Date().toISOString();
    const record = {
      _id: doc._id || generateId(),
      createdAt: doc.createdAt || now,
      updatedAt: now,
      ...doc,
    };
    col.push(record);
    persist();
    return record;
  },

  insertMany(name, docs) {
    const col = this.getCollection(name);
    const now = new Date().toISOString();
    const records = docs.map((doc) => ({
      _id: doc._id || generateId(),
      createdAt: doc.createdAt || now,
      updatedAt: now,
      ...doc,
    }));
    col.push(...records);
    persist();
    return records;
  },

  updateById(name, id, updates) {
    const col = this.getCollection(name);
    const idx = col.findIndex((item) => String(item._id) === String(id));
    if (idx === -1) return null;
    col[idx] = {
      ...col[idx],
      ...updates,
      _id: col[idx]._id,
      updatedAt: new Date().toISOString(),
    };
    persist();
    return col[idx];
  },

  deleteById(name, id) {
    const col = this.getCollection(name);
    const idx = col.findIndex((item) => String(item._id) === String(id));
    if (idx === -1) return null;
    const [removed] = col.splice(idx, 1);
    persist();
    return removed;
  },

  count(name, filter = {}) {
    return this.find(name, filter).length;
  },
};
