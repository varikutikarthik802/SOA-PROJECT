# PS004 – Multi-Property Hospitality Reservation & Management System

**Academic Year:** 2026–2027  
**Team Code:** PS04-S55-12  
**Course:** 24SDCS03R – SOA Programming and Microservices  
**Institution:** KL University  

---

## 🏛️ System Architecture

```
React (Vite + Tailwind, Port 5173)
               │ (REST / JSON)
               ▼
   Spring Cloud API Gateway (Port 8080)
   ├── JWT Auth & Role Verification Filter
   └── Service Discovery Routing via lb://
               │
   ┌───────────┼─────────────┬──────────────┬──────────────┬──────────────┐
   ▼           ▼             ▼              ▼              ▼              ▼
Auth        Property       Room        Reservation      Payment      Notification
Service     Service       Service        Service        Service        Service
(8081)      (8082)        (8083)         (8084)         (8085)         (8086)
  │           │             │              │              │              │
auth_db   property_db    room_db     reservation_db   payment_db  notification_db
```

* **Eureka Server:** Registry running on `http://localhost:8761`
* **API Gateway:** Central entrance on `http://localhost:8080`
* **Database Isolation:** 6 distinct PostgreSQL databases ensuring microservice autonomy.

---

## 🚀 Setup & Execution Guide

### 1. PostgreSQL Database Setup
Open **psql** or **pgAdmin 4 Query Tool** as `postgres` superuser and run:
```bash
psql -U postgres -f database/database-setup.sql
psql -U postgres -f database/seed-data.sql
```
This generates the `ps004user` role, all 6 microservice databases (`auth_db`, `property_db`, `room_db`, `reservation_db`, `payment_db`, `notification_db`), and populates sample hotel inventory, users, and rooms.

### 2. Building the Microservices
In the root `backend/` folder:
```bash
cd backend
mvn clean install -DskipTests
```

### 3. Launching All Services
You can run the provided PowerShell orchestrator script:
```powershell
.\start-all.ps1
```
Or start each service individually:
```bash
# Terminal 1: Eureka
cd backend/eureka-server && mvn spring-boot:run

# Terminal 2: API Gateway
cd backend/api-gateway && mvn spring-boot:run

# Terminal 3 to 8: Business Microservices
cd backend/auth-service && mvn spring-boot:run
cd backend/property-service && mvn spring-boot:run
cd backend/room-service && mvn spring-boot:run
cd backend/reservation-service && mvn spring-boot:run
cd backend/payment-service && mvn spring-boot:run
cd backend/notification-service && mvn spring-boot:run
```

### 4. Running the Frontend
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173** in your web browser.

---

## 🔑 Demo Login Accounts

| Role | Email | Password | Access |
|---|---|---|---|
| **Admin** | `admin@stayease.com` | `admin123` | Full control, property approvals, monitor bookings & transactions |
| **Property Owner** | `owner@stayease.com` | `owner123` | Manage properties, room rates & inventory, view guests |
| **Customer** | `customer@stayease.com` | `customer123` | Search hotels, book rooms, simulate payments, booking history |

---

## 🛡️ Key Features & Faculty Review Highlights
* **Pure Microservices:** No monolithic database sharing or cross-service FK coupling.
* **Service Discovery:** Netflix Eureka registry automatically monitors service heartbeats.
* **API Gateway Routing:** Unified port 8080 with JWT authentication enforcement.
* **Double Booking Prevention:** Overlapping date query logic rejects concurrent bookings on the same room.
* **Simulated Payment Gateway:** Tracks transactional references, manages payment ledger with rollback support.
