# System Architecture
## PS004 – Multi-Property Hospitality Reservation & Management System

### 1. Microservices Overview

| Service | Port | Responsibility | Database |
|---|---|---|---|
| **Eureka Server** | 8761 | Service registry and discovery | — |
| **API Gateway** | 8080 | Single entry point, routing (`lb://`), CORS, JWT filter | — |
| **Auth Service** | 8081 | Registration, login, JWT generation, user CRUD | `auth_db` |
| **Property Service** | 8082 | Hotel management & admin approval workflow | `property_db` |
| **Room Service** | 8083 | Room inventory, pricing, capacity, availability | `room_db` |
| **Reservation Service** | 8084 | Booking lifecycle, overlap prevention, LoadBalanced notification calls | `reservation_db` |
| **Payment Service** | 8085 | Simulated payment processing & transaction history | `payment_db` |
| **Notification Service** | 8086 | In-app booking/cancellation notifications | `notification_db` |

### 2. Request & Security Flow
1. The **React Frontend** (port `5173`) sends all API requests to **API Gateway** (port `8080`).
2. `JwtAuthenticationFilter` in the API Gateway allows public endpoints (`/api/auth/login`, `/api/auth/register`, `/api/properties/public/**`, `/api/rooms/public/**`) and validates `Authorization: Bearer <token>` on all protected routes.
3. For valid tokens, the Gateway injects `X-Auth-User-Id`, `X-Auth-User-Role`, and `X-Auth-User-Email` headers and routes via `lb://SERVICE-NAME` using Eureka + Spring Cloud LoadBalancer.
4. Downstream services enforce ownership and role rules using the verified identity headers.
