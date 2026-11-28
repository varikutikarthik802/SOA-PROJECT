
package com.ps004.reservation.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class ReservationDTO {

    @Data
    public static class GuestRequest {

        @NotBlank
        private String fullName;

        @NotNull
        @Min(1)
        @Max(120)
        private Integer age;

        private String email;

        private String phone;
    }

    @Data
    public static class CreateRequest {

        @NotNull
        private Long roomId;

        @NotNull
        private Long propertyId;

        @NotNull
        private LocalDate checkIn;

        @NotNull
        private LocalDate checkOut;

        private String guestName;
        private String guestEmail;
        private String guestPhone;
        private String specialRequests;

        @NotNull
        @Min(1)
        private Integer guestCount;

        @NotEmpty
        @Valid
        private List<GuestRequest> guests = new ArrayList<>();
    }

    @Data
    public static class GuestResponse {

        private Long id;
        private String fullName;
        private Integer age;
        private String email;
        private String phone;
    }

    @Data
    public static class Response {

        private Long id;
        private Long customerId;
        private Long roomId;
        private Long propertyId;
        private LocalDate checkIn;
        private LocalDate checkOut;
        private BigDecimal totalAmount;
        private String status;
        private String guestName;
        private String guestEmail;
        private String guestPhone;
        private String specialRequests;
        private Integer guestCount;
        private List<GuestResponse> guests = new ArrayList<>();
        private LocalDateTime createdAt;
    }

    @Data
    public static class AvailabilityRequest {
        private Long roomId;
        private LocalDate checkIn;
        private LocalDate checkOut;
    }
}
