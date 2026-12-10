Node.js Demo App – CI/CD Pipeline

Project Overview

This project demonstrates an automated CI/CD pipeline using GitHub Actions, Node.js, and Docker.

The pipeline automatically tests the Node.js application, builds a Docker image, and pushes the image to Docker Hub whenever code is pushed to the "main" branch.

Technologies Used

- Ubuntu
- Node.js
- Docker
- Git and GitHub
- GitHub Actions
- Docker Hub

Project Structure

nodejs-demo-app/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── Dockerfile
├── package.json
├── server.js
├── server.test.js
└── README.md

CI/CD Pipeline Workflow

1. Developer pushes code to the GitHub repository.
2. GitHub Actions automatically starts the workflow.
3. The pipeline checks out the source code.
4. Node.js dependencies are installed.
5. Automated tests are executed.
6. Docker image is built.
7. GitHub Actions authenticates with Docker Hub using repository secrets.
8. Docker image is pushed to Docker Hub.

Docker Hub Image

Repository: "jeniljl/nodejs-demo-app"

Image Tag: "latest"

Run the Application

Pull the Docker image:

docker pull jeniljl/nodejs-demo-app:latest

Run the container:

docker run -d -p 3000:3000 --name nodejs-demo-container jeniljl/nodejs-demo-app:latest

Open the application:

http://localhost:3000

Run Automated Tests

Execute:

npm test

GitHub Repository

https://github.com/jenil-mark/nodejs-demo-app

Conclusion

This project demonstrates how CI/CD automation simplifies application testing, Docker image building, and deployment using GitHub Actions and Docker Hub.
