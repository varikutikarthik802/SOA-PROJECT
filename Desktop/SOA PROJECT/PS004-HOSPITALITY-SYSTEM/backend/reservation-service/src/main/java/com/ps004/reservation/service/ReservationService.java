
package com.ps004.reservation.service;

import com.ps004.reservation.dto.ReservationDTO;
import com.ps004.reservation.entity.Reservation;
import com.ps004.reservation.entity.ReservationGuest;
import com.ps004.reservation.repository.ReservationGuestRepository;
import com.ps004.reservation.repository.ReservationRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final ReservationGuestRepository reservationGuestRepository;
    private final RestTemplate restTemplate;

    @Transactional
    public ReservationDTO.Response createReservation(
            Long customerId,
            ReservationDTO.CreateRequest request,
            BigDecimal pricePerNight) {

        // 1. Validate booking dates
        if (!request.getCheckIn().isBefore(request.getCheckOut())) {
            throw new RuntimeException(
                    "Check-in date must be before check-out date");
        }

        if (request.getCheckIn().isBefore(LocalDate.now())) {
            throw new RuntimeException(
                    "Check-in date cannot be in the past");
        }

        // 2. Fetch room information from Room Service
        Map<String, Object> room;

        try {
            room = restTemplate.getForObject(
                    "http://ROOM-SERVICE/api/rooms/public/{id}",
                    Map.class,
                    request.getRoomId()
            );
        } catch (Exception e) {
            throw new RuntimeException(
                    "Unable to retrieve room details from Room Service");
        }

        if (room == null) {
            throw new RuntimeException("Room not found");
        }

        // 3. Validate room capacity
        Object capacityValue = room.get("capacity");

        if (capacityValue == null) {
            throw new RuntimeException(
                    "Room capacity information is unavailable");
        }

        int capacity = ((Number) capacityValue).intValue();

        Integer guestCount = request.getGuestCount();

        if (guestCount == null || guestCount < 1) {
            throw new RuntimeException(
                    "At least one guest is required");
        }

        if (guestCount > capacity) {
            throw new RuntimeException(
                    "Guest count exceeds room capacity. Maximum capacity: "
                            + capacity);
        }

        // 4. Validate room availability
        Object availableValue = room.get("available");

        if (availableValue instanceof Boolean
                && !((Boolean) availableValue)) {
            throw new RuntimeException(
                    "This room is currently unavailable");
        }

        // 5. Verify that the room belongs to the requested property
        Object roomPropertyId = room.get("propertyId");

        if (roomPropertyId instanceof Number
                && ((Number) roomPropertyId).longValue()
                != request.getPropertyId()) {
            throw new RuntimeException(
                    "Selected room does not belong to this property");
        }

        // 6. Validate guest details
        List<ReservationDTO.GuestRequest> guestRequests =
                request.getGuests();

        if (guestRequests == null || guestRequests.size() != guestCount) {
            throw new RuntimeException(
                    "Guest count must match the number of guest details provided");
        }

        for (ReservationDTO.GuestRequest guest : guestRequests) {
            if (guest.getFullName() == null
                    || guest.getFullName().isBlank()) {
                throw new RuntimeException(
                        "Every guest must have a full name");
            }

            if (guest.getAge() == null
                    || guest.getAge() < 1
                    || guest.getAge() > 120) {
                throw new RuntimeException(
                        "Enter a valid age for every guest");
            }
        }

        // 7. Check overlapping reservations
        List<Reservation> overlapping =
                reservationRepository.findOverlapping(
                        request.getRoomId(),
                        request.getCheckIn(),
                        request.getCheckOut()
                );

        if (!overlapping.isEmpty()) {
            throw new RuntimeException(
                    "Room is not available for the selected dates");
        }

        // 8. Calculate booking amount
        long nights = ChronoUnit.DAYS.between(
                request.getCheckIn(),
                request.getCheckOut()
        );

        BigDecimal totalAmount =
                pricePerNight.multiply(BigDecimal.valueOf(nights));

        // 9. Use first guest as the primary guest
        ReservationDTO.GuestRequest firstGuest = guestRequests.get(0);

        // 10. Create reservation
        Reservation reservation = Reservation.builder()
                .customerId(customerId)
                .roomId(request.getRoomId())
                .propertyId(request.getPropertyId())
                .checkIn(request.getCheckIn())
                .checkOut(request.getCheckOut())
                .totalAmount(totalAmount)
                .guestName(firstGuest.getFullName())
                .guestEmail(firstGuest.getEmail())
                .guestPhone(firstGuest.getPhone())
                .specialRequests(request.getSpecialRequests())
                .guestCount(guestCount)
                .status(Reservation.Status.PENDING)
                .build();

        Reservation savedReservation =
                reservationRepository.save(reservation);

        // 11. Save all guests in reservation_guests table
        List<ReservationGuest> guests = new ArrayList<>();

        for (ReservationDTO.GuestRequest guestRequest : guestRequests) {

            ReservationGuest guest = ReservationGuest.builder()
                    .reservation(savedReservation)
                    .fullName(guestRequest.getFullName())
                    .age(guestRequest.getAge())
                    .email(guestRequest.getEmail())
                    .phone(guestRequest.getPhone())
                    .build();

            guests.add(guest);
        }

        List<ReservationGuest> savedGuests =
                reservationGuestRepository.saveAll(guests);

        savedReservation.setGuests(savedGuests);

        // 12. Return reservation with guest details
        return toResponse(savedReservation);
    }

    public List<ReservationDTO.Response> getByCustomer(Long customerId) {
        return reservationRepository.findByCustomerId(customerId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<ReservationDTO.Response> getByProperty(Long propertyId) {
        return reservationRepository.findByPropertyId(propertyId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<ReservationDTO.Response> getAll() {
        return reservationRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public ReservationDTO.Response getById(Long id) {
        return toResponse(
                reservationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Reservation not found: " + id))
        );
    }

    @Transactional
    public ReservationDTO.Response confirm(Long id) {

        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Reservation not found: " + id));

        reservation.setStatus(Reservation.Status.CONFIRMED);

        Reservation saved = reservationRepository.save(reservation);

        sendNotification(
                saved.getCustomerId(),
                "BOOKING_CONFIRMED",
                "Booking Confirmed!",
                "Your reservation #" + saved.getId()
                        + " (" + saved.getCheckIn()
                        + " to " + saved.getCheckOut()
                        + ") is confirmed."
        );

        return toResponse(saved);
    }

    @Transactional
    public ReservationDTO.Response cancel(
            Long id, Long requesterId, String role) {

        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Reservation not found: " + id));

        if (!"ADMIN".equals(role)
                && !reservation.getCustomerId().equals(requesterId)) {
            throw new RuntimeException("Unauthorized");
        }

        reservation.setStatus(Reservation.Status.CANCELLED);

        Reservation saved = reservationRepository.save(reservation);

        sendNotification(
                saved.getCustomerId(),
                "BOOKING_CANCELLED",
                "Booking Cancelled",
                "Your reservation #" + saved.getId()
                        + " has been cancelled."
        );

        return toResponse(saved);
    }

    private void sendNotification(
            Long userId,
            String type,
            String title,
            String message) {

        try {
            String url =
                    "http://NOTIFICATION-SERVICE/api/notifications/create"
                            + "?userId={userId}"
                            + "&type={type}"
                            + "&title={title}"
                            + "&message={message}";

            restTemplate.postForObject(
                    url,
                    null,
                    String.class,
                    userId,
                    type,
                    title,
                    message
            );

        } catch (Exception ignored) {
            // Notification failure should not stop reservation processing.
        }
    }

    public boolean isAvailable(
            Long roomId,
            LocalDate checkIn,
            LocalDate checkOut) {

        return reservationRepository.findOverlapping(
                roomId, checkIn, checkOut
        ).isEmpty();
    }

    private ReservationDTO.Response toResponse(Reservation reservation) {

        ReservationDTO.Response response =
                new ReservationDTO.Response();

        response.setId(reservation.getId());
        response.setCustomerId(reservation.getCustomerId());
        response.setRoomId(reservation.getRoomId());
        response.setPropertyId(reservation.getPropertyId());
        response.setCheckIn(reservation.getCheckIn());
        response.setCheckOut(reservation.getCheckOut());
        response.setTotalAmount(reservation.getTotalAmount());
        response.setStatus(reservation.getStatus().name());
        response.setGuestName(reservation.getGuestName());
        response.setGuestEmail(reservation.getGuestEmail());
        response.setGuestPhone(reservation.getGuestPhone());
        response.setSpecialRequests(reservation.getSpecialRequests());
        response.setGuestCount(reservation.getGuestCount());
        response.setCreatedAt(reservation.getCreatedAt());

        if (reservation.getGuests() != null) {

            List<ReservationDTO.GuestResponse> guestResponses =
                    reservation.getGuests()
                            .stream()
                            .map(guest -> {

                                ReservationDTO.GuestResponse guestResponse =
                                        new ReservationDTO.GuestResponse();

                                guestResponse.setId(guest.getId());
                                guestResponse.setFullName(
                                        guest.getFullName());
                                guestResponse.setAge(guest.getAge());
                                guestResponse.setEmail(guest.getEmail());
                                guestResponse.setPhone(guest.getPhone());

                                return guestResponse;
                            })
                            .collect(Collectors.toList());

            response.setGuests(guestResponses);
        }

        return response;
    }
}
