FROM node:18-alpine
WORKDIR /app
COPY backend-api/package*.json ./
RUN npm install --production
COPY backend-api/src ./src
EXPOSE 3000
CMD ["node", "src/app.js"]
