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

## Step 2: Deploy Backend on Render

### 2.1 Create a New Web Service

1. Log in to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** and select **"Web Service"**
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `anime-essemble-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`

### 2.2 Add Environment Variables

In the Render dashboard for your backend service, add these environment variables:

| Key              | Value                                                                  |
| ---------------- | ---------------------------------------------------------------------- |
| `MONGO_URI`      | Your MongoDB connection string (see below)                             |
| `PORT`           | `10000` (or leave blank, Render will provide it)                       |
| `UPLOAD_PATH`    | `/app/backend/upload/images`                                           |
| `IMAGE_BASE_URL` | Your backend URL (e.g., `https://anime-essemble-backend.onrender.com`) |

### 2.3 Get Your MongoDB URI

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

### 2.4 Wait for Deployment

- Click **"Create Web Service"**
- Wait for the build to complete (may take a few minutes)
- Check the logs for any errors

---

## Step 3: Deploy Frontend on Render

### 3.1 Create a Static Site

1. In Render dashboard, click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `anime-essemble-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `build`

### 3.2 Add Environment Variables

Add this environment variable:

| Key                     | Value                                                                  |
| ----------------------- | ---------------------------------------------------------------------- |
| `REACT_APP_BACKEND_URL` | Your backend URL (e.g., `https://anime-essemble-backend.onrender.com`) |

### 3.3 Wait for Deployment

- Click **"Create Static Site"**
- Wait for the build to complete

---

## Step 4: Configure CORS on Backend

After deploying, you need to update your backend's CORS settings to allow your frontend domain.

1. Go to your backend service on Render
2. Click **"Environment"**
3. Add a new environment variable:
   - Key: `ALLOWED_ORIGINS`
   - Value: Your frontend URL (e.g., `https://anime-essemble-frontend.onrender.com`)

Then update your backend/index.js to use this:

```javascript
// At the top of your file, after other requires
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : ["http://localhost:3000"];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg =
          "The CORS policy for this site does not allow access from the specified Origin.";
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
  }),
);
```

---

## Step 5: Test Your Deployment

1. Visit your frontend URL (e.g., `https://anime-essemble-frontend.onrender.com`)
2. Test login/signup
3. Test adding products to cart
4. If using admin panel, test adding products

---

## Important Notes

### Image Uploads

- Render has an **ephemeral filesystem** - uploaded images will be lost when the service restarts
- For production, consider using **Cloudinary** for image storage
- To set up Cloudinary:
  1. Create a Cloudinary account at https://cloudinary.com/
  2. Get your Cloud Name, API Key, and API Secret
  3. Install cloudinary and multer-storage-cloudinary:

```
bash
npm install cloudinary multer-storage-cloudinary
```

4. Update backend/index.js to use Cloudinary

### Free Tier Limitations

- Backend services on free tier spin down after 15 minutes of inactivity
- First request after idle may take a few seconds
- For always-on service, consider upgrading to a paid plan

### Troubleshooting

**Frontend can't connect to backend:**

- Check that `REACT_APP_BACKEND_URL` is set correctly
- Check that CORS is configured properly

**Images not loading:**

- Check that `IMAGE_BASE_URL` is set correctly
- For production, use Cloudinary instead of local storage

**Database connection errors:**

- Verify `MONGO_URI` is correct
- Check that your IP is whitelisted in MongoDB Atlas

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
