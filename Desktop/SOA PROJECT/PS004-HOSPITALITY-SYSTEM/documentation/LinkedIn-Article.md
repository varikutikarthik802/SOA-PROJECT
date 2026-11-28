# Building StayEase (PS004): A Microservices-Based Multi-Property Hospitality Reservation & Management System

**Course:** 24SDCS03R – SOA Programming and Microservices | **Team:** PS04-S55-12 | **KL University**

Traditional hospitality systems are often fragmented monoliths: customers struggle to compare room rates and availability across hotels, while independent property owners lack unified tools to manage multi-property inventory without risking double bookings.

As part of our **SOA Programming and Microservices** coursework (`24SDCS03R`), our team (**PS04-S55-12**) designed and implemented **PS004 – StayEase**, a full-stack multi-property hospitality reservation and management system using **Design Thinking & Innovation (DTI)** principles and cloud-native Spring Boot microservices.

---

### 💡 Applying Design Thinking & Innovation (DTI)
- **Empathize & Define:** Customers need real-time availability, transparent pricing, and instant booking status; owners need centralized multi-hotel room control; administrators need approval governance and payment monitoring.
- **Ideate & Architect:** We decomposed the domain into **eight autonomous Spring Boot 3.2.5 applications** backed by **six isolated PostgreSQL databases** (strict database-per-service isolation, zero cross-DB foreign keys).
- **Prototype & Test:** Built a responsive **React 18 + Tailwind CSS** SPA communicating exclusively with a **Spring Cloud API Gateway (Port 8080)**.

---

### 🏗️ Technical Highlights
1. **Service Discovery & Load Balancing:** Every microservice registers with **Netflix Eureka (8761)**; Spring Cloud Gateway routes traffic using `lb://SERVICE-NAME`, and `reservation-service` dispatches notifications via `@LoadBalanced RestTemplate`.
2. **Gateway-Enforced Security:** Stateless **JWT** authentication with **BCrypt** hashing in `auth-service` (`8081`), validated centrally by `JwtAuthenticationFilter` in `api-gateway`, which injects verified `X-Auth-User-Id` and `X-Auth-User-Role` headers downstream.
3. **Overlap-Safe Reservation Workflow:** `reservation-service` (`8084`) runs date-overlap queries to prevent double bookings, calculates totals, integrates with simulated `payment-service` (`8085`), and triggers in-app notifications via `notification-service` (`8086`).

---

### 🚀 Key Takeaways
Building independent services forced clean API contracts, stateless security, and resilient inter-service communication—turning textbook SOA concepts into a working full-stack hospitality platform.

#SpringBoot #Microservices #Java21 #ReactJS #PostgreSQL #SpringCloud #Eureka #APIGateway #KLUniversity #SoftwareArchitecture
