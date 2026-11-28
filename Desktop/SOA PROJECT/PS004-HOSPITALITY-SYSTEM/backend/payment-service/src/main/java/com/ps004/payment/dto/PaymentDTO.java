package com.ps004.payment.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PaymentDTO {

    @Data
    public static class PayRequest {
        @NotNull private Long reservationId;
        @NotNull @Positive private BigDecimal amount;
        private String method;
        // Simulated card fields (not stored)
        private String cardNumber;
        private String cardHolder;
        private String expiryDate;
        private String cvv;
    }

    @Data
    public static class Response {
        private Long id;
        private Long reservationId;
        private Long userId;
        private BigDecimal amount;
        private String method;
        private String status;
        private String transactionRef;
        private String failureReason;
        private LocalDateTime createdAt;
        private String message;
    }
}
