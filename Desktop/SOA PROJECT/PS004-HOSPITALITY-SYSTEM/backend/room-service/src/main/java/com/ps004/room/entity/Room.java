package com.ps004.room.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "rooms")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "property_id", nullable = false)
    private Long propertyId;

    @Column(nullable = false)
    private String roomNumber;

    @Column(nullable = false)
    private String roomType; // SINGLE, DOUBLE, SUITE, DELUXE

    @Column(nullable = false)
    private BigDecimal pricePerNight;

    private Integer capacity;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String imageUrl;
    private String amenities;

    @Builder.Default
    private Boolean available = true;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
