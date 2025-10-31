# Frontend (React + Vite)
FROM node:22

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Expose Vite's dev server port
EXPOSE 5173

# Start development server
CMD ["npm", "run", "dev", "--", "--host"]
