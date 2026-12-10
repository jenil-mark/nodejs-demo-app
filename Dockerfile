# Use Node.js 18 as the base image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy application file
COPY server.js .

# Expose application port
EXPOSE 3000

# Start Node.js application
CMD ["node", "server.js"]

