# Food Delivery Management System

## Overview
A microservices-based Food Delivery Platform consisting of three services:
- **Restaurant Service** (Port 4001): Manages restaurants and menus.
- **Order Service** (Port 4002): Handling order processing.
- **Delivery Service** (Port 4003): Managing deliveries.

## Technology Stack
- **Node.js & Express**: Backend services.
- **Docker & Docker Compose**: Containerization and Orchestration.
- **Antigravity**: Development and testing environment.

## Deployment
### Option 1: Docker (Recommended)
Run the following command to start all services:
```bash
docker-compose up --build
```

### Option 2: Local Node.js (Fallback)
If Docker is unavailable, run services individually:
```bash
node restaurant-service/server.js
node delivery-service/server.js
# Ensure ENV variables are set for Order Service matching the above ports
node order-service/server.js
```

## API Testing & Verification
All APIs were tested using Antigravity's internal tools (simulated via Curl).

### Restaurant Service
- `GET /restaurants`: Returns list of all restaurants.
- `GET /restaurants/:id/menu`: Returns menu for a specific restaurant.
- `GET /health`: Checks service status.

### Order Service
- `POST /orders`: Creates a new order (validates restaurant & menu items).
- `GET /orders`: Lists all orders.
- `PUT /orders/:id/status`: Updates order status.

### Delivery Service
- `GET /deliveries`: Lists all deliveries.
- `PUT /deliveries/:id/status`: Updates delivery status.

## Proof of Execution
Screenshots/Logs of successful API responses are stored in the `screenshots/` directory.
