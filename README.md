cat << 'EOF' > README.md
# Elevate Labs DevOps Internship - Task 1

Automated CI/CD pipeline using **GitHub Actions**, **Node.js**, **Docker**, and **Docker Hub** triggered on pushes to `main`.

## What Was Built
- **Node.js App (`index.js`, `test.js`, `package.json`):** Simple Express app with a unit test script (`npm test`).
- **Docker Setup (`Dockerfile`, `.dockerignore`):** Containerizes the app on `node:20-alpine` exposing port `3000`.
- **CI/CD Workflow (`.github/workflows/main.yml`):** Installs dependencies, runs tests, logs into Docker Hub via GitHub Secrets, and builds/pushes the Docker image (`latest` and commit SHA tags).
EOF

