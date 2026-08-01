FROM node:24-alpine
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production
COPY backend ./backend
COPY frontend ./frontend
COPY docs ./docs
EXPOSE 3000
CMD ["node", "backend/dist/index.js"]
