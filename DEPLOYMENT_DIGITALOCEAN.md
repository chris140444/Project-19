# Deployment Guide: DigitalOcean

This guide outlines how to deploy the Medical Network MVP to DigitalOcean using **App Platform** and **Managed PostgreSQL**.

## 1. Managed Database (PostgreSQL)

1. Log in to your DigitalOcean Control Panel.
2. Click **Create** -> **Databases**.
3. Choose **PostgreSQL**, select your region, and choose the "Basic" plan for the MVP.
4. Once created, go to the "Overview" tab and copy the **Connection Details**.
5. **Important:** Add your local IP and the App Platform (once created) to the "Trusted Sources" to allow connections.

## 2. App Platform (Backend & Frontend)

DigitalOcean App Platform can host both services from this monorepo.

1. Click **Create** -> **Apps**.
2. Connect your GitHub repository.
3. **Configure the Backend:**
   - Resource Type: Web Service.
   - HTTP Port: `8000`.
   - Build Command: `pip install -r requirements.txt`.
   - Run Command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`.
   - **Environment Variables:**
     - `DATABASE_URL`: (Use the connection string from your Managed Database).
     - `BACKEND_CORS_ORIGINS`: `["https://your-frontend-domain.com"]`.

4. **Configure the Frontend:**
   - Resource Type: Web Service (or Static Site if using export).
   - HTTP Port: `3000`.
   - Build Command: `npm run build`.
   - Run Command: `npm start`.
   - **Environment Variables:**
     - `NEXT_PUBLIC_API_URL`: `https://your-backend-api-domain.com/api/v1`.

## 3. Deployment using Docker (Alternative)

If you prefer using Docker, the repository includes `Dockerfile` for both services.

1. Enable the **DigitalOcean Container Registry**.
2. Build and push your images:
   ```bash
   docker build -t registry.digitalocean.com/your-registry/backend ./backend
   docker push registry.digitalocean.com/your-registry/backend
   ```
3. Deploy the App Platform using the images from the registry.

## 4. Initial Migration

Once the backend is live, you need to run your migrations (Alembic) to create the tables in the Managed Database.
```bash
cd backend
export DATABASE_URL="your-managed-db-url"
alembic upgrade head
```
