package com.ps004.reservation.controller;

import com.ps004.reservation.dto.ReservationDTO;
import com.ps004.reservation.service.ReservationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ReservationController {

    private final ReservationService reservationService;

    @PostMapping
    public ResponseEntity<ReservationDTO.Response> createReservation(
            @RequestHeader("X-Auth-User-Id") Long customerId,
            @Valid @RequestBody ReservationDTO.CreateRequest request,
            @RequestParam BigDecimal pricePerNight) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(reservationService.createReservation(customerId, request, pricePerNight));
    }

    @GetMapping("/my-reservations")
    public ResponseEntity<List<ReservationDTO.Response>> getMyReservations(
            @RequestHeader("X-Auth-User-Id") Long customerId) {
        return ResponseEntity.ok(reservationService.getByCustomer(customerId));
    }

    @GetMapping("/property/{propertyId}")
    public ResponseEntity<List<ReservationDTO.Response>> getByProperty(@PathVariable Long propertyId) {
        return ResponseEntity.ok(reservationService.getByProperty(propertyId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReservationDTO.Response> getById(@PathVariable Long id) {
        return ResponseEntity.ok(reservationService.getById(id));
    }

    @PutMapping("/{id}/confirm")
    public ResponseEntity<ReservationDTO.Response> confirm(@PathVariable Long id) {
        return ResponseEntity.ok(reservationService.confirm(id));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<ReservationDTO.Response> cancel(
            @PathVariable Long id,
            @RequestHeader("X-Auth-User-Id") Long userId,
            @RequestHeader("X-Auth-User-Role") String role) {
        return ResponseEntity.ok(reservationService.cancel(id, userId, role));
    }

    @GetMapping("/check-availability")
    public ResponseEntity<Map<String, Boolean>> checkAvailability(
            @RequestParam Long roomId,
            @RequestParam String checkIn,
            @RequestParam String checkOut) {
        boolean available = reservationService.isAvailable(
                roomId, LocalDate.parse(checkIn), LocalDate.parse(checkOut));
        return ResponseEntity.ok(Map.of("available", available));
    }

    @GetMapping("/admin/all")
    public ResponseEntity<List<ReservationDTO.Response>> getAll() {
        return ResponseEntity.ok(reservationService.getAll());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "reservation-service"));
    }
}
