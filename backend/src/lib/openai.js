const OpenAI = require('openai');

let client;

function getOpenAIClient() {
  if (client) return client;
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing OPENAI_API_KEY in environment');
  }
  client = new OpenAI({ apiKey });
  return client;
}

module.exports = { getOpenAIClient };

