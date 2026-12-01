# Online Food Ordering System

A full-stack mini project built with React (Vite), Node.js, Express, and MongoDB Atlas.

## Features
- Browse food menu by category
- Add/remove items from cart and change quantities
- Place an order with customer details and delivery address
- Save orders in MongoDB Atlas
- View recent orders (demo order tracking)
- Responsive layout

## Project structure
```text
online-food-ordering-system/
├── frontend/   # React + Vite (deploy on Vercel)
└── backend/    # Express + Mongoose API (deploy on Render)
```

## 1. Run locally

### Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set your MongoDB Atlas connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```
Start the API:
```bash
npm run dev
```
Health check: `http://localhost:5000/api/health`

### Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start:
```bash
npm run dev
```
Open `http://localhost:5173`.

## 2. MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and password.
3. In Network Access, allow your development IP. For a student demo, `0.0.0.0/0` can be used temporarily; restrict it after deployment if possible.
4. Choose Connect > Drivers > Node.js and copy the connection string.
5. Replace the username, password, cluster URL and database name in `backend/.env`.
6. Never commit `.env` files or expose the MongoDB URI in frontend code.

## 3. Upload to GitHub
Run these commands from the project root:
```bash
git init
git add .
git commit -m "Initial food ordering project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Create the empty GitHub repository first. Do not upload `node_modules` or `.env`.

## 4. Deploy backend to Render
1. Push this project to GitHub.
2. In Render, create a **New Web Service** and select the repository.
3. Set **Root Directory** to `backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `MONGODB_URI` = your Atlas connection string
   - `CLIENT_URL` = your deployed Vercel URL (for example `https://your-app.vercel.app`)
   - `NODE_ENV` = `production`
7. Deploy and copy the Render service URL, e.g. `https://your-api.onrender.com`.

## 5. Deploy frontend to Vercel
1. Import the same GitHub repository in Vercel.
2. Set **Root Directory** to `frontend`.
3. Framework preset: Vite.
4. Add environment variable:
   - `VITE_API_URL` = `https://your-api.onrender.com/api`
5. Deploy.
6. Update Render's `CLIENT_URL` to the exact Vercel URL and redeploy the backend if needed.

## Notes
- This is an educational starter project, not a production payment system.
- No real payment gateway is connected. Orders are stored with status `Placed`.
- The menu is seeded from sample data in the backend, so no menu setup is required.
- Render free services may sleep when idle; the first request can take a little longer.
