# AnimeEssemble Hosting Plan - Render Deployment

## Phase 1: Environment Variable Setup

- [ ] Create `frontend/.env` file with `REACT_APP_BACKEND_URL` variable
- [ ] Create `backend/.env` file with MongoDB URI

## Phase 2: Update Frontend Code

- [ ] Update `frontend/src/Context/ShopContext.jsx` - replace localhost:4000 with env variable
- [ ] Update `frontend/src/Pages/LoginSignup.jsx` - replace localhost:4000 with env variable
- [ ] Update `frontend/src/Components/Popular/Popular.jsx` - replace localhost:4000 with env variable
- [ ] Update `frontend/src/Components/NewCollections/NewCollections.jsx` - replace localhost:4000 with env variable

## Phase 3: Update Backend Code

- [ ] Update `backend/index.js` - use environment variable for MongoDB connection string
- [ ] Update `backend/index.js` - update image URL to use dynamic backend URL

## Phase 4: Build and Deploy

- [ ] Build frontend for production
- [ ] Create Render deployment guide
