# Deployment Guide

## Frontend (Vercel)

1. **Prerequisites:**
   - Vercel account
   - GitHub repository connected to Vercel

2. **Deploy Steps:**
   - Push code to GitHub
   - Connect your GitHub repo to Vercel
   - Set Root Directory: `frontend`
   - Set Environment Variables:
     - `VITE_API_URL`: Your backend URL (e.g., `https://pearmedia-backend.onrender.com`)
   - Deploy

3. **Or using Vercel CLI:**
   ```bash
   npm i -g vercel
   cd frontend
   vercel --prod
   ```

## Backend (Render)

1. **Prerequisites:**
   - Render account
   - GitHub repository

2. **Deploy Steps:**
   - Go to Render.com → New → Web Service
   - Connect GitHub repository
   - Set Root Directory: `backend`
   - Set Environment Variables:
     - `OPENAI_API_KEY`: Your OpenAI API key
     - `MONGODB_URI`: MongoDB connection string
     - `CLIENT_ORIGIN`: Your frontend URL (e.g., `https://yourapp.vercel.app`)
     - `PORT`: `10000`
   - Deploy

3. **Database:**
   - For production MongoDB, use MongoDB Atlas (free tier available)
   - Connection string format: `mongodb+srv://user:password@cluster.mongodb.net/pearmedia_ai`

## Environment Variables Checklist

### Backend (.env)
- [ ] `PORT=10000`
- [ ] `MONGODB_URI=<your_mongodb_atlas_uri>`
- [ ] `CLIENT_ORIGIN=<your_frontend_url>`
- [ ] `OPENAI_API_KEY=<your_key>`
- [ ] `OPENAI_TEXT_MODEL=gpt-4o-mini`
- [ ] `OPENAI_VISION_MODEL=gpt-4o-mini`
- [ ] `OPENAI_IMAGE_MODEL=dall-e-3`

### Frontend (.env or Vercel Environment Variables)
- [ ] `VITE_API_URL=<your_backend_url>`

## Post-Deployment Testing
- [ ] Backend health check: `/api/health`
- [ ] Frontend loads correctly
- [ ] API calls work from frontend
- [ ] Image generation flows work
- [ ] Text processing flows work
