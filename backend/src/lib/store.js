const mongoose = require('mongoose');
const { Generation } = require('../models/Generation');

const memory = [];

function isMongoReady() {
  return mongoose.connection?.readyState === 1;
}

async function createGeneration(doc) {
  if (isMongoReady()) {
    const created = await Generation.create(doc);
    return {
      id: created._id.toString(),
      ...created.toObject(),
    };
  }
  const id = String(Date.now()) + Math.random().toString(16).slice(2);
  const now = new Date();
  const item = { _id: id, ...doc, createdAt: now, updatedAt: now };
  memory.unshift(item);
  return { id, ...item };
}

async function listGenerations(limit = 20) {
  const lim = Math.min(limit, 50);
  if (isMongoReady()) {
    const items = await Generation.find().sort({ createdAt: -1 }).limit(lim).lean();
    return items.map((x) => ({ id: x._id.toString(), ...x }));
  }
  return memory.slice(0, lim).map((x) => ({ id: x._id, ...x }));
}

module.exports = { createGeneration, listGenerations, isMongoReady };

