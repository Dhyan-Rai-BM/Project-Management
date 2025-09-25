#!/bin/bash

# Project Management System Startup Script
# This script starts both the Django backend and React frontend

set -e

echo "🚀 Starting Project Management System..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Python 3 is installed
if ! command -v python3 &> /dev/null; then
    print_error "Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm."
    exit 1
fi

# Check if Docker is installed (required)
if ! command -v docker &> /dev/null; then
    print_error "Docker is required but not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is available
if ! docker compose version &> /dev/null && ! docker-compose version &> /dev/null; then
    print_error "Docker Compose is required but not installed. Please install Docker Compose first."
    exit 1
fi

print_status "All required tools are installed."

# Start PostgreSQL with Docker
print_status "Starting PostgreSQL with Docker..."
cd backend

# Stop any existing containers first
docker-compose down 2>/dev/null || true

# Start PostgreSQL container
docker-compose up -d db
print_success "PostgreSQL is starting up..."
sleep 10

# Wait for PostgreSQL to be ready
print_status "Waiting for PostgreSQL to be ready..."
until docker-compose exec -T db pg_isready -U postgres; do
    print_status "Waiting for PostgreSQL..."
    sleep 2
done

print_success "PostgreSQL is ready!"
cd ..

# Backend setup and start
print_status "Setting up Django backend..."

cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    print_status "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
print_status "Activating virtual environment..."
source venv/bin/activate

# Install Python dependencies
print_status "Installing Python dependencies..."
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    print_status "Creating .env file..."
    cp env.example .env
    print_warning "Please update the .env file with your database credentials if needed."
fi

# Run Django migrations
print_status "Running Django migrations..."
python manage.py makemigrations
python manage.py migrate

# Check if database connection is working
print_status "Testing database connection..."
python manage.py shell -c "
from django.db import connection
try:
    with connection.cursor() as cursor:
        cursor.execute('SELECT 1')
    print('Database connection successful')
except Exception as e:
    print(f'Database connection failed: {e}')
    exit(1)
"

# Create superuser if it doesn't exist
print_status "Creating superuser (if needed)..."
python manage.py shell -c "
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
    print('Superuser created: username=admin, password=admin123')
else:
    print('Superuser already exists')
"

# Start Django development server in background
print_status "Starting Django backend server..."
python manage.py runserver 8000 &
DJANGO_PID=$!
print_success "Django backend started on http://localhost:8000"

cd ..

# Frontend setup and start
print_status "Setting up React frontend..."

cd frontend

# Install Node.js dependencies
print_status "Installing Node.js dependencies..."
npm install

# Start React development server in background
print_status "Starting React frontend server..."
npm start &
REACT_PID=$!

cd ..

# Wait a moment for servers to start
sleep 3

print_success "🎉 Project Management System is now running!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "📊 GraphQL Playground: http://localhost:8000/graphql/"
echo "👤 Admin Panel: http://localhost:8000/admin/ (admin/admin123)"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    print_status "Shutting down servers..."
    kill $DJANGO_PID 2>/dev/null || true
    kill $REACT_PID 2>/dev/null || true
    
    # Stop Docker containers
    print_status "Stopping Docker containers..."
    cd backend
    docker-compose down 2>/dev/null || true
    cd ..
    
    print_success "All services stopped."
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for background processes
wait
