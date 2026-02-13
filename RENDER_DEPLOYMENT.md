# Deploying AnimeEssemble on Render

This guide will help you deploy your MERN stack e-commerce application on Render.

## Prerequisites

1. A [Render](https://render.com/) account
2. A [MongoDB Atlas](https://www.mongodb.com/atlas/database) account (you already have one)
3. Your code pushed to GitHub

---

## Changes Made for Deployment

Before deploying, I've made the following changes to your code:

1. **LoginSignup.jsx** - Fixed hardcoded localhost URL in signup function
2. **backend/index.js** - Added support for environment variables:
   - `MONGO_URI` - MongoDB connection string
   - `PORT` - Server port (provided by Render)
   - `UPLOAD_PATH` - Path for image uploads
   - `IMAGE_BASE_URL` - Base URL for serving images
   - `ALLOWED_ORIGINS` - Allowed origins for CORS

---

## Step 1: Push Code to GitHub

1. Create a new repository on GitHub
2. Push your code:

```
bash
git init
git add .
git commit -m "Prepare for Render deployment"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

---

## Step 2: Configure MongoDB Atlas Network Access

**IMPORTANT: This is required for your backend to connect to MongoDB**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Log in to your account
3. Click on **"Network Access"** in the left sidebar
4. Click **"Add IP Address"**
5. For **development/testing**, add:
   - IP Address: `0.0.0.0/0` (allows access from anywhere)
   - Or add your specific Render backend URL
6. Click **"Confirm"**

**For production**, it's recommended to:

- Add specific IP addresses
- Or use VPC peering with Render's private network

---

## Step 3: Deploy Backend on Render

### 3.1 Create a New Web Service

1. Log in to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** and select **"Web Service"**
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `anime-essemble-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`

### 3.2 Add Environment Variables

In the Render dashboard for your backend service, add these environment variables:

| Key               | Value                                                                    |
| ----------------- | ------------------------------------------------------------------------ |
| `MONGO_URI`       | Your MongoDB connection string (see below)                               |
| `PORT`            | `10000` (or leave blank, Render will provide it)                         |
| `UPLOAD_PATH`     | `/app/backend/upload/images`                                             |
| `IMAGE_BASE_URL`  | Your backend URL (e.g., `https://anime-essemble-backend.onrender.com`)   |
| `ALLOWED_ORIGINS` | Your frontend URL (e.g., `https://anime-essemble-frontend.onrender.com`) |

### 3.3 Get Your MongoDB URI

From MongoDB Atlas:

1. Go to your cluster
2. Click **"Connect"** → **"Connect your application"**
3. Copy the connection string
4. Replace `<password>` with your actual password
5. Use this as `MONGO_URI` value

Example:

```
mongodb+srv://deewakarjha0541:1450200215@cluster0.qrjyuyt.mongodb.net/e-commerce
```

### 3.4 Wait for Deployment

- Click **"Create Web Service"**
- Wait for the build to complete (may take a few minutes)
- Check the logs for any errors

---

## Step 4: Deploy Frontend on Render

### 4.1 Create a Static Site

1. In Render dashboard, click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `anime-essemble-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `build`

### 4.2 Add Environment Variables

Add this environment variable:

| Key                     | Value                                                                  |
| ----------------------- | ---------------------------------------------------------------------- |
| `REACT_APP_BACKEND_URL` | Your backend URL (e.g., `https://anime-essemble-backend.onrender.com`) |

### 4.3 Wait for Deployment

- Click **"Create Static Site"**
- Wait for the build to complete

---

## Step 5: Test Your Deployment

1. Visit your frontend URL (e.g., `https://anime-essemble-frontend.onrender.com`)
2. Test login/signup
3. Test adding products to cart
4. If using admin panel, test adding products

---

## Important Issues & Solutions

### Issue 1: Image Uploads Will Be Lost (Ephemeral Filesystem)

**Problem:** Render has an ephemeral filesystem - uploaded images will be lost when the service restarts.

**Solution: Use Cloudinary for Image Storage**

1. **Create a Cloudinary account:**
   - Go to https://cloudinary.com/
   - Sign up for a free account

2. **Get your Cloudinary credentials:**
   - Go to Dashboard
   - Note down: Cloud Name, API Key, API Secret

3. **Install Cloudinary packages:**

```
bash
   cd backend
   npm install cloudinary multer-storage-cloudinary

```

4. **Update backend/index.js:**

   Replace the multer configuration with Cloudinary:

```
javascript
   const cloudinary = require('cloudinary').v2;
   const { CloudinaryStorage } = require('multer-storage-cloudinary');

   // Configure Cloudinary
   cloudinary.config({
     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
     api_key: process.env.CLOUDINARY_API_KEY,
     api_secret: process.env.CLOUDINARY_API_SECRET,
   });

   // Create Cloudinary storage engine
   const storage = new CloudinaryStorage({
     cloudinary: cloudinary,
     params: {
       folder: 'anime-essemble',
       allowed_formats: ['jpg', 'png', 'jpeg', 'gif'],
     },
   });

   const upload = multer({ storage: storage });

   // Update the upload endpoint
   app.post("/upload", upload.single('product'), (req, res) => {
     res.json({
       success: 1,
       image_url: req.file.path  // This will be the Cloudinary URL
     });
   });

```

5. **Add these environment variables in Render:**
   | Key | Value |
   |-----|-------|
   | `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
   | `CLOUDINARY_API_KEY` | Your Cloudinary API key |
   | `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |

---

### Issue 2: Free Tier Services Spin Down

**Problem:** On Render's free tier, services spin down after 15 minutes of inactivity. The first request after idle will take longer (30-60 seconds) to respond.

**Solutions:**

1. **Upgrade to paid plan** (recommended for production):
   - Web services start at $7/month
   - Services stay always-on
   - Go to: Render Dashboard → Your Service → Plan → Select "Starter" or "Standard"

2. **Use a free uptime monitor:**
   - Use a service like UptimeRobot (free) or Cron-job.org
   - Set it to ping your backend every 5-10 minutes
   - This keeps your service awake

3. **Accept the delay:**
   - For development/testing, this is fine
   - First request after idle will be slow, subsequent requests will be fast

---

### Issue 3: MongoDB Connection Issues

**Problem:** Backend cannot connect to MongoDB Atlas.

**Solutions:**

1. **Check network access** (as shown in Step 2 above):
   - Go to MongoDB Atlas → Network Access
   - Add `0.0.0.0/0` or your Render backend URL

2. **Verify MONGO_URI:**
   - Make sure the connection string is correct
   - Check that the password is correct (special characters need URL encoding)

3. **Check logs:**
   - Go to Render Dashboard → Your Backend Service → Logs
   - Look for MongoDB connection errors

---

## Quick Reference

| Service  | URL Format                                     |
| -------- | ---------------------------------------------- |
| Backend  | `https://anime-essemble-backend.onrender.com`  |
| Frontend | `https://anime-essemble-frontend.onrender.com` |

---

## Updating Your Deployment

To update after code changes:

1. Push changes to GitHub
2. Render automatically detects changes and redeploys

---

For any issues, check the logs in the Render dashboard for both services.
