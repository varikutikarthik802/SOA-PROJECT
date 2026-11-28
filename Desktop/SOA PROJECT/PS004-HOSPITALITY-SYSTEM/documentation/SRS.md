# Software Requirements Specification (SRS)
## PS004 – Multi-Property Hospitality Reservation & Management System

**Team:** PS04-S55-12  
**Course:** 24SDCS03R – SOA Programming and Microservices  
**Institution:** KL University  
**Academic Year:** 2026–2027 (Odd Semester)

---

### 1. Introduction
#### 1.1 Purpose
This document specifies the functional and non-functional requirements for **PS004 – Multi-Property Hospitality Reservation & Management System (StayEase)**, a centralized hotel discovery, reservation, and property management platform built on a Java Spring Boot microservices architecture.

#### 1.2 Scope
The system unifies three primary user roles:
- **Customer:** Discovers approved hotels, searches by city, inspects room inventory and pricing, checks date-based availability, creates reservations, completes simulated payments, receives notifications, and manages booking history.
- **Property Owner:** Registers and manages multiple hotel properties, configures rooms (type, price, capacity, amenities, availability), and monitors/manages guest reservations.
- **Administrator:** Oversees all users, approves/suspends properties, and monitors platform-wide reservations, payments, and statistics.

---

### 2. Functional Requirements
1. **Authentication & Authorization (`auth-service:8081`)**
   - User registration with role selection (`CUSTOMER`, `OWNER`).
   - Login with BCrypt password verification and JWT access token issuance.
   - Admin user management (list, toggle active status, delete).
2. **Property Management (`property-service:8082`)**
   - Owner CRUD operations for hotel properties.
   - Public hotel listing and city-based search (approved properties only).
   - Admin approval workflow (`PENDING` → `APPROVED` / `REJECTED` / `SUSPENDED`).
3. **Room Management (`room-service:8083`)**
   - Owner CRUD operations for rooms associated with a property.
   - Room type (`SINGLE`, `DOUBLE`, `DELUXE`, `SUITE`), price per night, capacity, amenities, and availability toggle.
4. **Reservation Management (`reservation-service:8084`)**
   - Date validation (`checkIn < checkOut`, `checkIn >= today`).
   - Double-booking prevention via overlapping date range query.
   - Automatic total amount calculation (`nights * pricePerNight`).
   - Status transitions (`PENDING` → `CONFIRMED` / `CANCELLED`).
   - Load-balanced inter-service notification dispatch on confirmation/cancellation.
5. **Payment Processing (`payment-service:8085`)**
   - Simulated payment processing (`CREDIT_CARD`, `DEBIT_CARD`, `UPI`, `NET_BANKING`) with transaction reference generation and failure handling.
6. **Notifications (`notification-service:8086`)**
   - In-app notifications for booking confirmations and cancellations, unread count, and mark-as-read actions.

---

### 3. Non-Functional Requirements
- **Modularity & Isolation:** Database-per-service pattern (6 independent PostgreSQL databases, zero cross-DB foreign keys).
- **Security:** Stateless JWT validation at the API Gateway (`8080`), BCrypt password hashing, CORS protection.
- **Scalability & Discovery:** Dynamic service registration via Netflix Eureka (`8761`) and client-side load balancing via `lb://SERVICE-NAME`.
- **Usability:** Responsive React 18 + Tailwind CSS frontend communicating exclusively through port `8080`.
