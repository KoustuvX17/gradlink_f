# Use Node.js 18
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies (ignore peer conflicts)
RUN npm install --legacy-peer-deps

# Copy the rest of the frontend code
COPY . .

# Expose frontend port (React default)
EXPOSE 3000

# Start the frontend
CMD ["npm", "start"]
