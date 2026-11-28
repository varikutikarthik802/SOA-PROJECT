# Academic Project Report
## PS004 – Multi-Property Hospitality Reservation & Management System (StayEase)

**Team:** PS04-S55-12 | **Institution:** KL University | **Course:** 24SDCS03R – SOA Programming and Microservices | **Academic Year:** 2026–2027 (Odd Semester)

---

### 1. Abstract
StayEase (PS004) is a centralized multi-property hospitality reservation and property management platform engineered with Java 21, Spring Boot 3.2.5, Spring Cloud (Netflix Eureka, Spring Cloud Gateway, Spring Cloud LoadBalancer), six isolated PostgreSQL databases, and a React 18 + Vite + Tailwind CSS frontend.

### 2. Introduction & Problem Statement
Independent hospitality platforms silo property inventory and force customers to navigate disconnected booking interfaces, causing manual availability errors, duplicate reservations, and poor scalability under peak demand.

### 3. Existing vs. Proposed System
- **Existing System:** Monolithic hotel-specific tools with shared schemas, manual booking sync, and limited multi-property support.
- **Proposed System:** Eight independently deployable Spring Boot applications with database-per-service isolation, centralized JWT validation at the API Gateway, automated date-overlap prevention, and role-based dashboards (`CUSTOMER`, `OWNER`, `ADMIN`).

### 4. Objectives
1. Centralize hotel discovery, room comparison, and reservation management.
2. Enforce stateless JWT + BCrypt authentication and role-based access control.
3. Achieve service discovery via Eureka (`8761`) and client-side load balancing via `lb://`.
4. Maintain strict database isolation across six PostgreSQL schemas (`auth_db`, `property_db`, `room_db`, `reservation_db`, `payment_db`, `notification_db`).

### 5. Software & Technology Stack
- **Backend:** Java 21, Spring Boot 3.2.5, Spring Cloud 2023.0.1, Spring Web, Spring Data JPA, Spring Security, JJWT 0.11.5, Maven 3.9.9.
- **Frontend:** React 18.3, Vite 5.3, Tailwind CSS 3.4, Axios 1.7, React Router 6.26, Lucide Icons.
- **Database:** PostgreSQL 18 + pgAdmin 4.

### 6. System Architecture & Diagrams
```mermaid
flowchart LR
    UI["React Frontend (:5173)"] --> GW["API Gateway (:8080)"]
    GW -->|"lb://AUTH-SERVICE"| Auth["Auth Service (:8081)"]
    GW -->|"lb://PROPERTY-SERVICE"| Prop["Property Service (:8082)"]
    GW -->|"lb://ROOM-SERVICE"| Room["Room Service (:8083)"]
    GW -->|"lb://RESERVATION-SERVICE"| Res["Reservation Service (:8084)"]
    GW -->|"lb://PAYMENT-SERVICE"| Pay["Payment Service (:8085)"]
    GW -->|"lb://NOTIFICATION-SERVICE"| Notif["Notification Service (:8086)"]
    Res -.->|"@LoadBalanced RestTemplate"| Notif
    Auth & Prop & Room & Res & Pay & Notif & GW --> E["Eureka Server (:8761)"]
```

#### Reservation Sequence Diagram
```mermaid
sequenceDiagram
    actor C as Customer
    participant UI as React Frontend
    participant GW as API Gateway (8080)
    participant RES as Reservation Service (8084)
    participant PAY as Payment Service (8085)
    participant NOTIF as Notification Service (8086)
    C->>UI: Select dates & submit booking
    UI->>GW: POST /api/reservations (Bearer JWT)
    GW->>RES: Forward + X-Auth-User-Id
    RES->>RES: Validate dates & overlap check
    RES-->>UI: Reservation PENDING
    UI->>GW: POST /api/payments/process
    GW->>PAY: Simulated card/UPI payment
    PAY-->>UI: Payment SUCCESS + TXN ref
    UI->>GW: PUT /api/reservations/{id}/confirm
    GW->>RES: Confirm booking
    RES->>NOTIF: POST /api/notifications/create
    RES-->>UI: Confirmed
```

### 7. Microservice Implementation, Security & Load Balancing
- **Eureka Server (`8761`):** Hosts live service registry (`eureka-server`).
- **API Gateway (`8080`):** Applies global CORS and `JwtAuthenticationFilter`, rejecting invalid/missing tokens with `401` and forwarding `X-Auth-User-Id`, `X-Auth-User-Role`, and `X-Auth-User-Email`.
- **Load Balancing Demonstration:** Multiple instances of any service (e.g., `room-service` on `8083` and `--server.port=8093`) register under the same Eureka `spring.application.name` and receive traffic distributed via `lb://ROOM-SERVICE`.

### 8. Advantages, Limitations & Future Enhancements
- **Advantages:** Fault isolation, independent scaling, clean separation of concerns, zero cross-database coupling.
- **Limitations:** Payments are simulated (`payment-service`), and local single-node deployment assumes synchronous HTTP calls.
- **Future Enhancements:** Integrate real payment gateways (Razorpay/Stripe), introduce Kafka/RabbitMQ event-driven notifications, Redis availability caching, and Docker Compose/Kubernetes deployment.

### 9. Conclusion
PS004 successfully demonstrates a production-style SOA & Microservices hospitality application integrating React, Spring Cloud Gateway, Netflix Eureka, JWT security, and six isolated PostgreSQL databases.
