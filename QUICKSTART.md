# 🚀 Quick Start Guide

## Prerequisites

Make sure you have installed:
- Docker (version 20.10+)
- Docker Compose (version 2.0+)

## Start the Application (3 Simple Steps)

### 1. Navigate to Project Directory
```bash
cd tp-docker
```

### 2. Start All Services
```bash
docker compose up -d
```

This will:
- Pull the MongoDB image
- Build the frontend and backend images
- Start all three containers
- Create the network and volumes

### 3. Access the Application

Open your browser and go to:
```
http://localhost:3000
```

That's it! 🎉

## Verify Everything is Running

```bash
docker compose ps
```

You should see three containers running:
- `client-management-mongodb` (healthy)
- `client-management-backend` (up)
- `client-management-frontend` (up)

## Test the API

```bash
# Check API health
curl http://localhost:5000/api/health

# Get all clients
curl http://localhost:5000/api/clients
```

## Connect MongoDB Compass

1. Open MongoDB Compass
2. Connection string: `mongodb://localhost:27018/clientsdb`
3. Click "Connect"

## Stop the Application

```bash
docker compose down
```

## View Logs

```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f mongodb
```

## Troubleshooting

### Port Already in Use

If you get a port conflict error:

1. Check what's using the port:
   ```bash
   netstat -tuln | grep <port>
   ```

2. Stop the conflicting service or change the port in `docker-compose.yml`

### Container Won't Start

1. Check logs:
   ```bash
   docker compose logs <service-name>
   ```

2. Rebuild the container:
   ```bash
   docker compose up -d --build <service-name>
   ```

### Frontend Can't Connect to Backend

1. Ensure backend is running:
   ```bash
   docker compose ps
   ```

2. Check backend logs:
   ```bash
   docker compose logs backend
   ```

## Development Mode

The application is configured for development with hot reload:

- **Frontend**: Edit files in `frontend/src/` - changes appear automatically
- **Backend**: Edit files in `backend/src/` - nodemon restarts the server

No need to rebuild containers for code changes!

## Clean Up Everything

To remove all containers, networks, and volumes:

```bash
docker compose down -v
```

⚠️ **Warning**: This will delete all data in the database!

## Need Help?

Check the complete documentation in [README.md](README.md)
