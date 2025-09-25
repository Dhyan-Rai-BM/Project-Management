## 📋 Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn
- Docker and Docker Compose

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd project-management
```

2. Run the startup script:
```bash
./start.sh
```

This script will:
- Start PostgreSQL with Docker
- Set up Python virtual environment
- Install backend dependencies
- Run database migrations
- Create admin user
- Install frontend dependencies
- Start both servers

**Note**: Docker and Docker Compose are required. The script will automatically handle all database setup using Docker containers.


- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **GraphQL Playground**: http://localhost:8000/graphql/
- **Django Admin**: http://localhost:8000/admin/

Default admin credentials:
- Username: `admin`
- Password: `admin123`

