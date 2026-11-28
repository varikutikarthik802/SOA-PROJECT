package com.ps004.payment.controller;

import com.ps004.payment.dto.PaymentDTO;
import com.ps004.payment.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/process")
    public ResponseEntity<PaymentDTO.Response> processPayment(
            @RequestHeader("X-Auth-User-Id") Long userId,
            @Valid @RequestBody PaymentDTO.PayRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(paymentService.processPayment(userId, request));
    }

    @GetMapping("/my-payments")
    public ResponseEntity<List<PaymentDTO.Response>> getMyPayments(
            @RequestHeader("X-Auth-User-Id") Long userId) {
        return ResponseEntity.ok(paymentService.getMyPayments(userId));
    }

    @GetMapping("/reservation/{reservationId}")
    public ResponseEntity<PaymentDTO.Response> getByReservation(@PathVariable Long reservationId) {
        return ResponseEntity.ok(paymentService.getByReservation(reservationId));
    }

    @GetMapping("/admin/all")
    public ResponseEntity<List<PaymentDTO.Response>> getAll() {
        return ResponseEntity.ok(paymentService.getAll());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "payment-service",
                "note", "SIMULATED payments only - no real transactions"));
    }
}
