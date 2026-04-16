require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const { aiRouter } = require('./routes/ai');
const { historyRouter } = require('./routes/history');

const PORT = process.env.PORT ? Number(process.env.PORT) : 8080;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pearmedia_ai';

async function main() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2500 });
    // eslint-disable-next-line no-console
    console.log('MongoDB connected');
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('MongoDB not reachable. Running with in-memory history.', String(e?.message || e));
  }

  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || true,
      credentials: false,
    })
  );
  app.use(express.json({ limit: '12mb' }));

  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/ai', aiRouter);
  app.use('/api/history', historyRouter);

  // eslint-disable-next-line no-console
  app.listen(PORT, () => console.log(`API listening on :${PORT}`));
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exitCode = 1;
});

