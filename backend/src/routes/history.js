const express = require('express');
const { listGenerations, isMongoReady } = require('../lib/store');

const historyRouter = express.Router();

historyRouter.get('/', async (req, res) => {
  const limit = Math.min(Number(req.query.limit || 20), 50);
  const items = await listGenerations(limit);
  res.json({
    storage: isMongoReady() ? 'mongodb' : 'memory',
    items: items.map((x) => ({
      id: x.id,
      type: x.type,
      inputPrompt: x.inputPrompt,
      enhancedPrompt: x.enhancedPrompt,
      analysis: x.analysis,
      images: x.images,
      createdAt: x.createdAt,
    })),
  });
});

module.exports = { historyRouter };

