# Skillio

**A Career Guidance and Skill Development Platform for Computer Science Students in Egypt.**

## About the Project

Skillio is a web-based platform designed to help Computer Science students discover suitable career paths, assess their skills, follow structured learning roadmaps, and collaborate with other students.

## Tech Stack

### Backend

- ASP.NET Core Web API (.NET 10)
- Entity Framework Core
- SQL Server
- ASP.NET Core Identity
- JWT Authentication
- SignalR

### Frontend

- React
- TypeScript
- Vite
- React Router
- CSS

### Testing

- xUnit
- SQL Server Integration Testing

### Future Development

- Python FastAPI for AI-powered features

## Project Architecture

The backend follows a layered architecture:

- **Skillio.Api:** API endpoints, controllers, middleware, and SignalR hubs.
- **Skillio.Services:** Business logic, service interfaces, and DTOs.
- **Skillio.Data:** Database entities, configurations, context, and seed data.
- **Skillio.Tests:** Unit and integration tests.
- **client:** React frontend application.
- **Documentation:** Project specifications and technical documentation.

## Getting Started

### Prerequisites

Install the following tools before running the project:

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)

### 1. Clone the Repository

```bash
git clone https://github.com/A7medfotouh/skillio.git
cd skillio
```

### 2. Restore Backend Dependencies

```bash
dotnet restore Skillio.slnx
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Run the Frontend

```bash
npm run dev
```

### 5. Run the Backend

Open another terminal in the project root and run:

```bash
dotnet run --project Skillio.Api
```

## Team Collaboration

Before starting work, always pull the latest changes:

```bash
git pull origin main
```

After completing your changes:

```bash
git add .
git commit -m "Describe your changes"
git push origin main
```

For larger features, create a separate branch and open a Pull Request.

## Project Documentation

Detailed project documentation is available in the `Documentation/` directory.

## Project Status

**Currently in Development.**

This project is developed as a graduation project.
git add README.md
git commit -m "Add project README"
git push