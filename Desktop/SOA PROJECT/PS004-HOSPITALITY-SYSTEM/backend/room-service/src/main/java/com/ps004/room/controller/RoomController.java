
package com.ps004.room.controller;

import com.ps004.room.dto.RoomDTO;
import com.ps004.room.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class RoomController {

    private final RoomService roomService;
    private final Environment environment;

    @PostMapping
    public ResponseEntity<RoomDTO.Response> createRoom(
            @Valid @RequestBody RoomDTO.CreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(roomService.createRoom(request));
    }

    @GetMapping("/public/property/{propertyId}")
    public ResponseEntity<List<RoomDTO.Response>> getRoomsByProperty(
            @PathVariable Long propertyId) {
        return ResponseEntity.ok(roomService.getRoomsByProperty(propertyId));
    }

    @GetMapping("/public/property/{propertyId}/available")
    public ResponseEntity<List<RoomDTO.Response>> getAvailableRooms(
            @PathVariable Long propertyId) {
        return ResponseEntity.ok(
                roomService.getAvailableRoomsByProperty(propertyId));
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<RoomDTO.Response> getRoomById(
            @PathVariable Long id) {
        return ResponseEntity.ok(roomService.getById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoomDTO.Response> updateRoom(
            @PathVariable Long id,
            @RequestBody RoomDTO.CreateRequest request) {
        return ResponseEntity.ok(roomService.updateRoom(id, request));
    }

    @PutMapping("/{id}/availability")
    public ResponseEntity<Map<String, String>> setAvailability(
            @PathVariable Long id,
            @RequestParam Boolean available) {
        roomService.setAvailability(id, available);
        return ResponseEntity.ok(
                Map.of("message", "Room availability updated"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteRoom(
            @PathVariable Long id) {
        roomService.deleteRoom(id);
        return ResponseEntity.ok(Map.of("message", "Room deleted"));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {

        String port = environment.getProperty(
                "local.server.port",
                environment.getProperty("server.port", "unknown")
        );

        return ResponseEntity.ok(Map.of(
                "status", "UP",
                "service", "room-service",
                "port", port
        ));
    }
}
