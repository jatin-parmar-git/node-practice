# Node.js Docker Practice

A practice project for learning Node.js with Docker containerization.

## Project Structure

```
.
├── app.js                 # Main application file
├── content/              # Text files for async operations
├── docker-compose.yaml   # Docker Compose configuration
├── package.json          # Node.js dependencies
└── .gitignore           # Git ignore rules
```

## Prerequisites

- Docker and Docker Compose installed
- Node.js (optional, for local development)

## Getting Started

### Development with Docker

1. Start the container:
```bash
docker compose up -d
```

2. Access container terminal:
```bash
docker compose exec nodeapp sh
```

3. Inside container, run the app:
```bash
node app.js
```

### Stop and Clean Up

```bash
# Stop containers
docker compose down

# Stop and remove volumes
docker compose down -v
```

## Features

- Async/await file operations
- Promise handling examples
- Docker development environment
- Volume mounting for live code changes

## Docker Configuration

- **Image:** node:24-alpine
- **Working Directory:** /app
- **Port:** 3000
- **Volumes:** Bidirectional sync between host and container

## Notes

- Changes to code on host are immediately reflected in the container
- Container runs with `sleep infinity` to keep it alive for manual testing
