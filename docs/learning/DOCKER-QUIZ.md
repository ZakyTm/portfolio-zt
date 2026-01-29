# Docker Quiz 🎯

> Test your Docker knowledge! Answers are at the bottom.

---

## 🟢 Level 1: Basics

### Q1. What is Docker?
- A) A virtual machine software
- B) A platform for developing, shipping, and running applications in containers
- C) A programming language
- D) A cloud hosting provider

---

### Q2. What is the difference between a Docker image and container?
- A) They are the same thing
- B) Image is a running instance; container is a template
- C) Image is a template/blueprint; container is a running instance
- D) Images are for Windows; containers are for Linux

---

### Q3. What command runs a container in the background?
- A) `docker run nginx`
- B) `docker run -d nginx`
- C) `docker run -b nginx`
- D) `docker run --background nginx`

---

### Q4. What does `-p 8080:80` mean in `docker run -p 8080:80 nginx`?
- A) Container uses port 8080, host uses port 80
- B) Host port 8080 maps to container port 80
- C) Both use port 8080 and 80
- D) It exposes 160 ports total

---

### Q5. How do you list running containers?
- A) `docker list`
- B) `docker containers`
- C) `docker ps`
- D) `docker show`

---

## 🟡 Level 2: Dockerfile & Building

### Q6. What is a Dockerfile?
- A) A container configuration
- B) A text file with instructions to build an image
- C) A running container log
- D) A Docker settings file

---

### Q7. What does the `FROM` instruction do in a Dockerfile?
- A) Copies files from host
- B) Specifies the base image to start from
- C) Sets the location of files
- D) Downloads a container

---

### Q8. What is the difference between `RUN` and `CMD` in Dockerfile?
- A) They are the same
- B) RUN executes during build; CMD specifies the default command at runtime
- C) RUN is for Linux; CMD is for Windows
- D) CMD executes during build; RUN at runtime

---

### Q9. What command builds an image from a Dockerfile?
- A) `docker create .`
- B) `docker make -t myapp .`
- C) `docker build -t myapp .`
- D) `docker compile -t myapp .`

---

### Q10. Why use `COPY package*.json ./` before `COPY . .` in Node.js Dockerfile?
- A) It's required syntax
- B) To leverage Docker layer caching (dependencies cached separately)
- C) Package.json must be copied first
- D) It runs faster this way

---

## 🔴 Level 3: Compose & Advanced

### Q11. What is Docker Compose used for?
- A) Building single containers
- B) Managing multi-container applications
- C) Creating Dockerfiles
- D) Connecting to Docker Hub

---

### Q12. What command starts all services defined in docker-compose.yml?
- A) `docker compose start`
- B) `docker compose run`
- C) `docker compose up`
- D) `docker compose begin`

---

### Q13. What is a Docker volume used for?
- A) Increasing container speed
- B) Persistent data storage that survives container removal
- C) Network configuration
- D) Image compression

---

### Q14. In Docker Compose, what does `depends_on` do?
- A) Ensures one service starts before another
- B) Shares data between services
- C) Sets environment variables
- D) Creates a network

---

### Q15. What is a multi-stage build in Docker?
- A) Building multiple containers
- B) Using multiple FROM statements to create smaller final images
- C) Building for multiple platforms
- D) Running multiple commands

---

---

## ✅ Answers

| Q | Answer | Explanation |
|---|--------|-------------|
| 1 | **B** | Docker is a containerization platform |
| 2 | **C** | Image = blueprint, Container = running instance |
| 3 | **B** | `-d` flag means detached (background) |
| 4 | **B** | Format is `host:container` |
| 5 | **C** | `docker ps` lists running containers |
| 6 | **B** | Dockerfile contains build instructions |
| 7 | **B** | FROM sets the base image |
| 8 | **B** | RUN = build time, CMD = runtime default |
| 9 | **C** | `docker build -t name .` builds an image |
| 10 | **B** | Separate COPY enables layer caching |
| 11 | **B** | Compose manages multi-container apps |
| 12 | **C** | `docker compose up` starts services |
| 13 | **B** | Volumes persist data beyond container lifecycle |
| 14 | **A** | Controls service startup order |
| 15 | **B** | Multiple FROM = smaller final image |

---

## 📊 Score Yourself

| Score | Level |
|-------|-------|
| 13-15 | 🏆 Docker Pro |
| 10-12 | 🥈 Container Confident |
| 7-9 | 🥉 Getting There |
| < 7 | 📚 Review the fundamentals |

---

## 🔄 Spaced Repetition Schedule

Review this quiz:
- [ ] Day 1 (today)
- [ ] Day 3
- [ ] Day 7
- [ ] Day 14
- [ ] Day 30
