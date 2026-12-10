cat << 'EOF' > README.md
# Elevate Labs DevOps Internship - Task 1: CI/CD Pipeline with GitHub Actions

Automated CI/CD pipeline built with **GitHub Actions**, **Node.js**, **Docker**, and **Docker Hub** that tests, builds, and pushes container images whenever changes are pushed to `main`.

## Project Structure
- `index.js` — Sample Express web application (`nodejs-demo-app`)
- `test.js` & `package.json` — Unit test script (`npm test`) and dependencies
- `Dockerfile` & `.dockerignore` — Container image definition (`node:20-alpine`, port `3000`)
- `.github/workflows/main.yml` — Automated CI/CD workflow (`test → build → push`)
- `screenshots/` — Verification screenshots of the GitHub Actions run and Docker Hub tags

## Pipeline Flow
1. **Checkout & Setup:** Checks out the repository and sets up Node.js `20` on `ubuntu-latest`.
2. **Test:** Installs dependencies (`npm ci`) and runs unit tests (`npm test`).
3. **Docker Build & Push:** Authenticates to Docker Hub using repository secrets (`DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN`), then builds and pushes `adityadocker0801/nodejs-demo-app:latest` and commit SHA tags.

## Verification
- **GitHub Actions Workflow:** Succeeded end-to-end on `main`.
- **Docker Hub Repository:** `https://hub.docker.com/r/adityadocker0801/nodejs-demo-app` (tags: `latest` and commit SHA).

### Screenshots
- GitHub Actions Run: `screenshots/` (successful `test-and-build` run)
- Docker Hub Tags: `screenshots/` (`latest` and commit SHA tags listed)
EOF
