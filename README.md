# Pear Media — AI Prototype (MERN)

Two required workflows:

- **Workflow A (Text)**: Text prompt → NLP enhancement → **user approval** → image generation
- **Workflow B (Image)**: Image upload → vision analysis → image variations generation

## Tech stack

- **Frontend**: React (JavaScript), Vite, Framer Motion, Axios
- **Backend**: Node.js, Express
- **DB**: MongoDB (Mongoose) with memory fallback
- **AI APIs**: OpenAI (text, vision, image generation)

## Run locally

### Backend

1. Create `backend/.env` from `backend/.env.example` and set `OPENAI_API_KEY`.
2. Start:

```bash
cd backend
npm run dev
```

### Frontend

1. Create `frontend/.env` from `frontend/.env.example` if needed.
2. Start:

```bash
cd frontend
npm run dev
```

## Deployment

### Option 1: Netlify (Frontend) + Render (Backend) ⭐ Recommended

- **Frontend**: Deploy `frontend/` on Netlify
- **Backend**: Deploy `backend/` on Render
- **See**: [NETLIFY_RENDER_GUIDE.md](./NETLIFY_RENDER_GUIDE.md)

### Option 2: Vercel (Frontend) + Render (Backend)

- **Frontend**: Deploy `frontend/` on Vercel, set `VITE_API_URL` to backend URL
- **Backend**: Deploy `backend/` on Render, set env vars from `.env.example`

