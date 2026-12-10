Node.js Demo App – CI/CD Pipeline

Project Overview

This project demonstrates an automated CI/CD pipeline using GitHub Actions, Node.js, and Docker.

Whenever code is pushed to the "main" branch, GitHub Actions automatically tests the application, builds a Docker image, and pushes it to Docker Hub.

Technologies Used

- Node.js
- Docker
- Git and GitHub
- GitHub Actions
- Docker Hub

Project Structure

nodejs-demo-app/
├── .github/
│   └── workflows/
│       └── main.yml
├── Dockerfile
├── package.json
├── server.js
├── server.test.js
└── README.md

CI/CD Workflow

1. Code is pushed to the "main" branch.
2. GitHub Actions starts automatically.
3. Automated tests are executed.
4. Docker image is built.
5. Docker image is pushed to Docker Hub.

Docker Hub Image

"jeniljl/nodejs-demo-app:latest"

Conclusion

Successfully implemented an automated CI/CD pipeline using GitHub Actions and Docker Hub.