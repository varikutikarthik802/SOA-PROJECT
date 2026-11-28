package com.ps004.property.controller;

import com.ps004.property.dto.PropertyDTO;
import com.ps004.property.service.PropertyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/properties")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class PropertyController {

    private final PropertyService propertyService;

    // Public endpoints
    @GetMapping("/public")
    public ResponseEntity<List<PropertyDTO.Response>> getApproved() {
        return ResponseEntity.ok(propertyService.getAllApproved());
    }

    @GetMapping("/public/search")
    public ResponseEntity<List<PropertyDTO.Response>> searchByCity(@RequestParam String city) {
        return ResponseEntity.ok(propertyService.searchByCity(city));
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<PropertyDTO.Response> getById(@PathVariable Long id) {
        return ResponseEntity.ok(propertyService.getById(id));
    }

    // Owner endpoints
    @PostMapping
    public ResponseEntity<PropertyDTO.Response> createProperty(
            @RequestHeader("X-Auth-User-Id") Long ownerId,
            @Valid @RequestBody PropertyDTO.CreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(propertyService.createProperty(ownerId, request));
    }

    @GetMapping("/my-properties")
    public ResponseEntity<List<PropertyDTO.Response>> getMyProperties(
            @RequestHeader("X-Auth-User-Id") Long ownerId) {
        return ResponseEntity.ok(propertyService.getByOwner(ownerId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PropertyDTO.Response> updateProperty(
            @PathVariable Long id,
            @RequestHeader("X-Auth-User-Id") Long ownerId,
            @RequestBody PropertyDTO.CreateRequest request) {
        return ResponseEntity.ok(propertyService.updateProperty(id, ownerId, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteProperty(
            @PathVariable Long id,
            @RequestHeader("X-Auth-User-Id") Long ownerId,
            @RequestHeader("X-Auth-User-Role") String role) {
        propertyService.deleteProperty(id, ownerId, role);
        return ResponseEntity.ok(Map.of("message", "Property deleted"));
    }

    // Admin endpoints
    @GetMapping("/admin/all")
    public ResponseEntity<List<PropertyDTO.Response>> getAllForAdmin() {
        return ResponseEntity.ok(propertyService.getAllForAdmin());
    }

    @PutMapping("/admin/{id}/status")
    public ResponseEntity<PropertyDTO.Response> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return ResponseEntity.ok(propertyService.updateStatus(id, status));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "service", "property-service"));
    }
}
