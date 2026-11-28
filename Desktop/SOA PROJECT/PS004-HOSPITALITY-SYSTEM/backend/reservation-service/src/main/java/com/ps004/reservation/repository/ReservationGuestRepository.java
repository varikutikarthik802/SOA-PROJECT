package com.ps004.reservation.repository;

import com.ps004.reservation.entity.ReservationGuest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReservationGuestRepository extends JpaRepository<ReservationGuest, Long> {

    List<ReservationGuest> findByReservationId(Long reservationId);
}