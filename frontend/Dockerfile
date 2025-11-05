# frontend/Dockerfile 

FROM node:18-alpine

LABEL maintainer="AI Code Reviewer Team"
LABEL description="Frontend React application for AI Code Reviewer"

WORKDIR /app

COPY package*.json ./

RUN npm install && \
    npm cache clean --force

COPY . .

RUN npm run build

EXPOSE 3000

ENV NODE_ENV=production
ENV REACT_APP_API_URL=http://localhost:5000/api

# Serve the built app with a simple HTTP server
CMD ["npx", "serve", "-s", "build", "-l", "3000"]
