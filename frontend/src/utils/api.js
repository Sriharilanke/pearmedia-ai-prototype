import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
})

export async function enhancePrompt(prompt) {
  const { data } = await api.post('/api/ai/text/enhance', { prompt })
  return data
}

export async function generateImage(prompt, size) {
  const { data } = await api.post('/api/ai/image/generate', { prompt, size })
  return data
}

export async function analyzeImage(imageBase64) {
  const { data } = await api.post('/api/ai/image/analyze', { imageBase64 })
  return data
}

export async function generateVariations(imageBase64, count) {
  const { data } = await api.post('/api/ai/image/variations', { imageBase64, count })
  return data
}

export async function getHistory(limit = 20) {
  const { data } = await api.get('/api/history', { params: { limit } })
  return data
}

