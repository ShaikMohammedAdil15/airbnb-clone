# Deployment Guide: Airbnb Clone

This guide outlines how to deploy your Airbnb Clone application:
1. **Frontend**: Hosted on **GitHub Pages** (as a static export).
2. **Backend**: Hosted on **Render** (or Fly.io, Railway, Railway, etc.) as a running Node.js process.

---

## 1. Deploying the Backend (Node.js/Express)

Since GitHub Pages only hosts static client-side sites, your backend server must be hosted on a platform supporting Node.js. We recommend **Render** (free tier).

### Step 1: Create a Render Account
1. Sign up at [Render](https://render.com/).
2. Link your GitHub repository.

### Step 2: Create a Web Service
1. Click **New** -> **Web Service**.
2. Select your repository.
3. Configure the service settings:
   - **Name**: `airbnb-clone-backend`
   - **Environment**: `Node`
   - **Root Directory**: `backend` (very important: point to the backend subdirectory)
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: `Free`
4. Under **Advanced Settings**, add the following environment variable:
   - `PORT`: `3001`
5. Click **Create Web Service**. 
6. Render will build and deploy the backend. Once completed, you will receive a public URL like `https://airbnb-clone-backend.onrender.com`. Copy this URL.

---

## 2. Deploying the Frontend (GitHub Pages)

### Step 1: Enable GitHub Actions Permissions
1. Go to your GitHub repository.
2. Click **Settings** -> **Actions** -> **General**.
3. Under **Workflow permissions**, select **Read and write permissions**.
4. Click **Save**.

### Step 2: Add Secrets for Build Variables
Next.js needs to know the API endpoint and base path prefix during build time.
1. Go to **Settings** -> **Secrets and variables** -> **Actions**.
2. Under **Repository secrets**, click **New repository secret** and add:
   - `NEXT_PUBLIC_API_URL`: Paste your Render backend URL (e.g., `https://airbnb-clone-backend.onrender.com`).
   - `NEXT_PUBLIC_BASE_PATH`: The subfolder path of your GitHub Pages site, usually the name of your repo prefixed with a slash (e.g., `/airbnb-clone`). Leave blank if using a custom domain.
3. Commit and push the code. The GitHub Action in `.github/workflows/deploy.yml` will automatically trigger, build the static site, and push the output files to a new branch called `gh-pages`.

### Step 3: Configure GitHub Pages to Serve the Branch
1. Once the Action completes, go to **Settings** -> **Pages**.
2. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `gh-pages` / `/ (root)`.
3. Click **Save**.
4. Your site will be live at `https://<username>.github.io/<repository-name>/` in a few minutes!

---

## 3. Local Production Build Testing
To build and test the static export locally:
1. Run `npm run build`. This generates the static site inside the `/out` directory.
2. Serve the static site locally to test using any basic HTTP server:
   ```bash
   npx serve out
   ```
