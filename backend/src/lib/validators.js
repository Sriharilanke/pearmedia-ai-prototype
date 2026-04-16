const { z } = require('zod');

const enhanceSchema = z.object({
  prompt: z.string().trim().min(3).max(1200),
});

const generateSchema = z.object({
  prompt: z.string().trim().min(3).max(2000),
  size: z.enum(['1024x1024', '1024x1536', '1536x1024']).optional(),
});

const analyzeSchema = z.object({
  imageBase64: z.string().min(50),
});

const variationsSchema = z.object({
  imageBase64: z.string().min(50),
  count: z.number().int().min(1).max(4).optional(),
});

function parseOr400(schema, body, res) {
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid request', details: parsed.error.flatten() });
    return null;
  }
  return parsed.data;
}

module.exports = {
  enhanceSchema,
  generateSchema,
  analyzeSchema,
  variationsSchema,
  parseOr400,
};

