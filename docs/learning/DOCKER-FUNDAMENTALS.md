# Docker Fundamentals 🐳

> Learn Docker from zero to deploying containers. Practical examples throughout.

---

## 📚 Table of Contents

1. [What is Docker?](#what-is-docker)
2. [Core Concepts](#core-concepts)
3. [Installation](#installation)
4. [Basic Commands](#basic-commands)
5. [Dockerfile](#dockerfile)
6. [Docker Compose](#docker-compose)
7. [Volumes & Networking](#volumes--networking)
8. [Best Practices](#best-practices)

---

## What is Docker?

### The Problem Docker Solves

> "It works on my machine!" 😅

Docker packages your app WITH its environment, so it runs the same everywhere.

### Container vs Virtual Machine

| Feature | Container | Virtual Machine |
|---------|-----------|-----------------|
| Size | MB (lightweight) | GB (heavy) |
| Startup | Seconds | Minutes |
| OS | Shares host OS kernel | Full OS per VM |
| Isolation | Process-level | Hardware-level |

```
┌─────────────────────────────────┐
│           Your App              │
├─────────────────────────────────┤
│         Container               │  ← Just your app + dependencies
├─────────────────────────────────┤
│         Docker Engine           │
├─────────────────────────────────┤
│         Host OS (Windows/Linux) │
├─────────────────────────────────┤
│         Hardware                │
└─────────────────────────────────┘
```

---

## Core Concepts

### 📦 Image vs Container

| Concept | What it is | Analogy |
|---------|------------|---------|
| **Image** | A blueprint/template | A cookie cutter |
| **Container** | A running instance of an image | The actual cookie |

- One image → Many containers
- Images are **read-only**
- Containers are **temporary** (can be created/destroyed)

### 🏠 Registry

A place to store and share images:
- **Docker Hub** — Public registry (like GitHub for images)
- **Private registries** — AWS ECR, Google GCR, etc.

---

## Installation

### Windows
1. Download Docker Desktop: https://docker.com/products/docker-desktop
2. Install and restart
3. Open terminal and verify:
```bash
docker --version
docker run hello-world
```

---

## Basic Commands

### 🟢 Level 1: Running Containers

```bash
# Run a container from an image
docker run nginx

# Run in background (-d = detached)
docker run -d nginx

# Run with port mapping (host:container)
docker run -d -p 8080:80 nginx
# Now visit localhost:8080

# Run with a custom name
docker run -d --name my-nginx -p 8080:80 nginx

# List running containers
docker ps

# List ALL containers (including stopped)
docker ps -a

# Stop a container
docker stop my-nginx

# Remove a container
docker rm my-nginx

# Remove AND stop
docker rm -f my-nginx
```

### 🟡 Level 2: Working with Images

```bash
# List local images
docker images

# Download an image
docker pull node:18

# Remove an image
docker rmi nginx

# Search Docker Hub
docker search nginx
```

### 💻 Interactive Mode

```bash
# Run container with interactive terminal
docker run -it ubuntu bash

# Execute command in running container
docker exec -it container-name bash
```

### 📋 Logs & Inspection

```bash
# View container logs
docker logs container-name

# Follow logs in real-time
docker logs -f container-name

# Inspect container details
docker inspect container-name
```

---

## Dockerfile

A Dockerfile is a **recipe** to build an image.

### Basic Structure

```dockerfile
# Base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Command to run
CMD ["npm", "start"]
```

### Common Instructions

| Instruction | Purpose | Example |
|-------------|---------|---------|
| `FROM` | Base image | `FROM node:18` |
| `WORKDIR` | Set working directory | `WORKDIR /app` |
| `COPY` | Copy files from host | `COPY . .` |
| `RUN` | Execute command during build | `RUN npm install` |
| `EXPOSE` | Document which port | `EXPOSE 3000` |
| `CMD` | Command to run at startup | `CMD ["npm", "start"]` |
| `ENV` | Set environment variable | `ENV NODE_ENV=production` |

### Building an Image

```bash
# Build from Dockerfile in current directory
docker build -t my-app:1.0 .

# Build with different Dockerfile
docker build -f Dockerfile.prod -t my-app:prod .
```

### Example: Next.js Dockerfile

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Docker Compose

Run **multiple containers** with one command.

### docker-compose.yml

```yaml
version: '3.8'

services:
  # Web application
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://user:pass@db:5432/mydb
    depends_on:
      - db

  # Database
  db:
    image: postgres:15
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: mydb
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Compose Commands

```bash
# Start all services
docker compose up

# Start in background
docker compose up -d

# Stop all services
docker compose down

# Rebuild images
docker compose up --build

# View logs
docker compose logs -f

# Run command in service
docker compose exec web bash
```

---

## Volumes & Networking

### 📁 Volumes (Persistent Data)

Containers are temporary — volumes save data permanently.

```bash
# Named volume
docker run -v mydata:/app/data nginx

# Bind mount (local folder → container)
docker run -v $(pwd)/src:/app/src nginx
```

**Volume types:**
| Type | Syntax | Use case |
|------|--------|----------|
| Named Volume | `-v mydata:/path` | Database storage |
| Bind Mount | `-v ./host:/container` | Development (hot reload) |

### 🌐 Networking

Containers can talk to each other via networks.

```bash
# Create network
docker network create my-network

# Run containers on same network
docker run -d --network my-network --name api my-api
docker run -d --network my-network --name db postgres

# Now 'api' can reach 'db' by name: postgres://db:5432
```

---

## Best Practices

### 1. Use Specific Image Tags
```dockerfile
# ❌ Bad
FROM node

# ✅ Good
FROM node:18-alpine
```

### 2. Use .dockerignore
```
node_modules
.git
*.log
.env
```

### 3. Multi-stage Builds
```dockerfile
# Build stage
FROM node:18 AS builder
RUN npm run build

# Production stage (smaller)
FROM node:18-alpine
COPY --from=builder /app/dist ./dist
```

### 4. Don't Run as Root
```dockerfile
USER node
```

### 5. One Process per Container
- Don't run multiple apps in one container
- Use Docker Compose for multiple services

---

## 🎯 Quick Reference Card

| Command | What it does |
|---------|--------------|
| `docker run image` | Run a container |
| `docker run -d -p 8080:80 image` | Run detached with port |
| `docker ps` | List running containers |
| `docker stop name` | Stop a container |
| `docker rm name` | Remove a container |
| `docker images` | List images |
| `docker build -t name .` | Build image from Dockerfile |
| `docker compose up -d` | Start all services |
| `docker compose down` | Stop all services |
| `docker logs name` | View logs |
| `docker exec -it name bash` | Enter container |

---

**Next:** Take the [Docker Quiz](./DOCKER-QUIZ.md) to test your knowledge!
