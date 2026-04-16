# Netlify + Render Deployment Guide

## Architecture
```
GitHub → Netlify (Frontend) + Render (Backend)
                    ↓                  ↓
            React + Vite         Express API
            (SPA)                (MongoDB)
```

## Frontend Deployment on Netlify

### Prerequisites
- GitHub account with your code pushed
- Netlify account

### Step-by-Step

1. **Push to GitHub** (if not done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/pearmedia-ai-prototype.git
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select GitHub and authorize
   - Choose `pearmedia-ai-prototype` repository
   - Configure build settings:
     - **Base directory:** `frontend`
     - **Build command:** `npm install && npm run build`
     - **Publish directory:** `dist`

3. **Set Environment Variables** in Netlify UI:
   - Click "Site settings" → "Build & deploy" → "Environment"
   - Add new variable:
     - **Key:** `VITE_API_URL`
     - **Value:** `https://pearmedia-backend.onrender.com` (update with your Render URL)

4. **Deploy**: Click "Deploy site"

## Backend Deployment on Render

### Prerequisites
- Render account
- GitHub account with your code
- MongoDB Atlas account (free tier available)

### Step-by-Step

1. **Set Up MongoDB Atlas**:
   - Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create free cluster
   - Get connection string: `mongodb+srv://user:password@cluster.mongodb.net/pearmedia_ai`

2. **Deploy on Render**:
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect your GitHub repo
   - Configure:
     - **Name:** `pearmedia-backend`
     - **Root Directory:** `backend`
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Environment:** `Node`
     - **Plan:** Free

3. **Set Environment Variables**:
   - Add these variables in Render:
     ```
     PORT=10000
     MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/pearmedia_ai
     CLIENT_ORIGIN=https://YOUR_NETLIFY_SITE.netlify.app
     OPENAI_API_KEY=your_api_key_here
     OPENAI_TEXT_MODEL=gpt-4o-mini
     OPENAI_VISION_MODEL=gpt-4o-mini
     OPENAI_IMAGE_MODEL=dall-e-3
     ```

4. **Update Frontend in Netlify**:
   - After backend is deployed, get its URL (e.g., `https://pearmedia-backend.onrender.com`)
   - Update `VITE_API_URL` in Netlify environment variables

## Environment Variables Checklist

### Frontend (.env or Netlify)
- [ ] `VITE_API_URL=https://pearmedia-backend.onrender.com`

### Backend (.env or Render)
- [ ] `PORT=10000`
- [ ] `MONGODB_URI=<mongodb_atlas_uri>`
- [ ] `CLIENT_ORIGIN=<netlify_frontend_url>`
- [ ] `OPENAI_API_KEY=<your_key>`
- [ ] `OPENAI_TEXT_MODEL=gpt-4o-mini`
- [ ] `OPENAI_VISION_MODEL=gpt-4o-mini`
- [ ] `OPENAI_IMAGE_MODEL=dall-e-3`

## Testing Deployment

1. **Check Backend Health**:
   - Visit `https://pearmedia-backend.onrender.com/api/health`
   - Should return `{"ok":true}`

2. **Check Frontend**:
   - Visit your Netlify URL
   - Should load React app

3. **Test API Connection**:
   - Open browser DevTools → Network
   - Try generating text/image
   - Check API calls to backend

## Troubleshooting

### Frontend build fails on Netlify
- Check Node version: set `NODE_VERSION=18` in netlify.toml ✅ (done)
- Verify `VITE_API_URL` is set

### Backend won't start on Render
- Check MongoDB connection string
- Verify all environment variables are set
- Check logs in Render dashboard

### API calls fail from frontend
- Check `CLIENT_ORIGIN` includes frontend URL with `https://`
- Check CORS in backend `src/index.js` is correctly configured
- Check `VITE_API_URL` in frontend matches backend URL

## Auto-Deployment

Both Netlify and Render watch your GitHub repository:
- **Netlify**: Redeploys when you push to `main` branch
- **Render**: Redeploys when you push to `main` branch (if configured)

Just push code and it deploys automatically! 🚀
