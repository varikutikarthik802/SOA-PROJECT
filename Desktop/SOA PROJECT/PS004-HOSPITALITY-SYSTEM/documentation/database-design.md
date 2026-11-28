# Database Design
## PS004 – Multi-Property Hospitality Reservation & Management System

Each business microservice owns an isolated PostgreSQL database. There are **no cross-database foreign keys**; logical references (e.g., `owner_id`, `property_id`, `room_id`, `customer_id`, `reservation_id`, `user_id`) are maintained via service APIs.

### 1. `auth_db` (`auth-service`)
- **`users`**: `id` (PK), `username` (UNIQUE), `email` (UNIQUE), `password` (BCrypt), `full_name`, `phone`, `role` (`ADMIN | OWNER | CUSTOMER`), `enabled`, `created_at`, `updated_at`

### 2. `property_db` (`property-service`)
- **`properties`**: `id` (PK), `owner_id`, `name`, `address`, `city`, `state`, `country`, `zip_code`, `description`, `image_url`, `phone`, `email`, `rating`, `total_rooms`, `status` (`PENDING | APPROVED | SUSPENDED | REJECTED`), `created_at`, `updated_at`

### 3. `room_db` (`room-service`)
- **`rooms`**: `id` (PK), `property_id`, `room_number`, `room_type`, `price_per_night`, `capacity`, `description`, `image_url`, `amenities`, `available`, `created_at`, `updated_at`

### 4. `reservation_db` (`reservation-service`)
- **`reservations`**: `id` (PK), `customer_id`, `room_id`, `property_id`, `check_in`, `check_out`, `total_amount`, `status` (`PENDING | CONFIRMED | CANCELLED | COMPLETED`), `guest_name`, `guest_email`, `guest_phone`, `special_requests`, `created_at`, `updated_at`

### 5. `payment_db` (`payment-service`)
- **`payments`**: `id` (PK), `reservation_id`, `user_id`, `amount`, `method`, `status` (`PENDING | SUCCESS | FAILED | REFUNDED`), `transaction_ref`, `failure_reason`, `created_at`

### 6. `notification_db` (`notification-service`)
- **`notifications`**: `id` (PK), `user_id`, `type`, `title`, `message`, `read_flag`, `created_at`
