const express = require('express');
const { getOpenAIClient } = require('../lib/openai');
const {
  enhanceSchema,
  generateSchema,
  analyzeSchema,
  variationsSchema,
  parseOr400,
} = require('../lib/validators');
const { toDataUrlPng } = require('../lib/images');
const { createGeneration } = require('../lib/store');

const aiRouter = express.Router();

aiRouter.post('/text/enhance', async (req, res) => {
  const data = parseOr400(enhanceSchema, req.body, res);
  if (!data) return;

  try {
    const client = getOpenAIClient();
    const model = process.env.OPENAI_TEXT_MODEL || 'gpt-4o-mini';
    const system =
      'You are an expert prompt engineer. Transform the following simple request into a 50-word descriptive masterpiece including lighting, camera angle, and artistic style. Keep it suitable for image generation. Output only the improved prompt.';

    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: data.prompt },
      ],
      temperature: 0.7,
    });

    const enhanced = completion.choices?.[0]?.message?.content?.trim() || data.prompt;

    const doc = await createGeneration({
      type: 'text',
      inputPrompt: data.prompt,
      enhancedPrompt: enhanced,
      images: [],
    });

    res.json({ enhancedPrompt: enhanced, id: doc.id });
  } catch (err) {
    res.status(500).json({ error: 'Enhancement failed', details: String(err?.message || err) });
  }
});

aiRouter.post('/image/generate', async (req, res) => {
  const data = parseOr400(generateSchema, req.body, res);
  if (!data) return;

  try {
    const client = getOpenAIClient();
    const model = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1';
    const size = data.size || '1024x1024';

    const img = await client.images.generate({
      model,
      prompt: data.prompt,
      size,
    });

    const base64 = img.data?.[0]?.b64_json;
    if (!base64) throw new Error('Image API returned no image bytes');

    const dataUrl = toDataUrlPng(base64);

    const doc = await createGeneration({
      type: 'text',
      inputPrompt: data.prompt,
      enhancedPrompt: data.prompt,
      images: [dataUrl],
    });

    res.json({ images: [dataUrl], id: doc.id });
  } catch (err) {
    res.status(500).json({ error: 'Image generation failed', details: String(err?.message || err) });
  }
});

aiRouter.post('/image/analyze', async (req, res) => {
  const data = parseOr400(analyzeSchema, req.body, res);
  if (!data) return;

  try {
    const client = getOpenAIClient();
    const model = process.env.OPENAI_VISION_MODEL || 'gpt-4o-mini';

    const prompt =
      'Analyze this image and return JSON with keys: mainObjects (array of strings), colorPalette (array of strings), artisticStyle (string), lighting (string), composition (string), caption (string). Return only valid JSON.';

    if (!client.responses?.create) {
      throw new Error('OpenAI client missing responses API. Update openai package or switch vision provider.');
    }

    const response = await client.responses.create({
      model,
      input: [
        {
          role: 'user',
          content: [
            { type: 'input_text', text: prompt },
            { type: 'input_image', image_url: data.imageBase64 },
          ],
        },
      ],
      temperature: 0.2,
    });

    const text = response.output_text?.trim?.() || '';
    let analysis;
    try {
      analysis = JSON.parse(text);
    } catch {
      analysis = { raw: text };
    }

    const doc = await createGeneration({
      type: 'image',
      analysis,
      images: [],
    });

    res.json({ analysis, id: doc.id });
  } catch (err) {
    res.status(500).json({ error: 'Image analysis failed', details: String(err?.message || err) });
  }
});

aiRouter.post('/image/variations', async (req, res) => {
  const data = parseOr400(variationsSchema, req.body, res);
  if (!data) return;

  try {
    const client = getOpenAIClient();
    const visionModel = process.env.OPENAI_VISION_MODEL || 'gpt-4o-mini';
    const imageModel = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1';
    const count = data.count || 3;

    if (!client.responses?.create) {
      throw new Error('OpenAI client missing responses API. Update openai package or switch vision provider.');
    }

    const analysisPrompt =
      'Analyze this image and extract: main subject, background, color palette, artistic style. Return as a single concise sentence.';
    const analysisResp = await client.responses.create({
      model: visionModel,
      input: [
        {
          role: 'user',
          content: [
            { type: 'input_text', text: analysisPrompt },
            { type: 'input_image', image_url: data.imageBase64 },
          ],
        },
      ],
      temperature: 0.2,
    });
    const analysisText = (analysisResp.output_text || '').trim();

    const variationPrompts = Array.from({ length: count }).map((_, i) => {
      const vibe =
        i === 0 ? 'cinematic, ultra-detailed' : i === 1 ? 'watercolor illustration' : i === 2 ? 'cyberpunk neon' : 'minimal studio';
      return `Create a new image variation inspired by this description: ${analysisText}. Variation style: ${vibe}. Keep the main subject consistent but change framing and mood.`;
    });

    const images = [];
    for (const p of variationPrompts) {
      // eslint-disable-next-line no-await-in-loop
      const img = await client.images.generate({ model: imageModel, prompt: p, size: '1024x1024' });
      const base64 = img.data?.[0]?.b64_json;
      if (base64) images.push(toDataUrlPng(base64));
    }

    const doc = await createGeneration({
      type: 'image',
      analysis: { description: analysisText },
      images,
    });

    res.json({ analysis: { description: analysisText }, images, id: doc.id });
  } catch (err) {
    res.status(500).json({ error: 'Variation generation failed', details: String(err?.message || err) });
  }
});

module.exports = { aiRouter };

