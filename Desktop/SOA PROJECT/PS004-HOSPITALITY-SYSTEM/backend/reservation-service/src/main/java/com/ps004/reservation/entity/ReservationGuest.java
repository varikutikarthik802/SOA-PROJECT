package com.ps004.reservation.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "reservation_guests")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationGuest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reservation_id", nullable = false)
    private Reservation reservation;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    private Integer age;

    private String email;

    private String phone;
}