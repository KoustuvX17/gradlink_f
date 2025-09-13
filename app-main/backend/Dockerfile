# Backend Dockerfile
FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Copy requirements and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy rest of backend
COPY . .

# Expose backend port (e.g. FastAPI default is 8000)
EXPOSE 8000

# Run the server
CMD ["python", "server.py"]
