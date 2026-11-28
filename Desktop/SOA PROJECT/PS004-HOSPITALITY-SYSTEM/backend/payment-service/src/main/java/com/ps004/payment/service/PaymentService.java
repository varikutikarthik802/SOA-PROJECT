package com.ps004.payment.service;

import com.ps004.payment.dto.PaymentDTO;
import com.ps004.payment.entity.Payment;
import com.ps004.payment.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;

    /**
     * SIMULATED PAYMENT PROCESSING
     * This is a simulation only - no real money is transferred.
     * 90% success rate simulation for demonstration purposes.
     */
    @Transactional
    public PaymentDTO.Response processPayment(Long userId, PaymentDTO.PayRequest request) {
        Payment payment = Payment.builder()
                .reservationId(request.getReservationId())
                .userId(userId)
                .amount(request.getAmount())
                .method(request.getMethod() != null ? request.getMethod() : "CREDIT_CARD")
                .status(Payment.Status.PENDING)
                .build();

        // Simulate payment processing (90% success rate)
        boolean success = new Random().nextInt(10) < 9;

        if (success) {
            payment.setStatus(Payment.Status.SUCCESS);
            payment.setTransactionRef("TXN-" + UUID.randomUUID().toString().substring(0, 12).toUpperCase());
        } else {
            payment.setStatus(Payment.Status.FAILED);
            payment.setFailureReason("Simulated payment failure – insufficient funds");
        }

        Payment saved = paymentRepository.save(payment);
        return toResponse(saved, success ? "Payment processed successfully (SIMULATED)" : "Payment failed (SIMULATED)");
    }

    public List<PaymentDTO.Response> getMyPayments(Long userId) {
        return paymentRepository.findByUserId(userId)
                .stream().map(p -> toResponse(p, null)).collect(Collectors.toList());
    }

    public PaymentDTO.Response getByReservation(Long reservationId) {
        return paymentRepository.findByReservationId(reservationId)
                .map(p -> toResponse(p, null))
                .orElseThrow(() -> new RuntimeException("Payment not found for reservation: " + reservationId));
    }

    public List<PaymentDTO.Response> getAll() {
        return paymentRepository.findAll()
                .stream().map(p -> toResponse(p, null)).collect(Collectors.toList());
    }

    private PaymentDTO.Response toResponse(Payment p, String message) {
        PaymentDTO.Response r = new PaymentDTO.Response();
        r.setId(p.getId());
        r.setReservationId(p.getReservationId());
        r.setUserId(p.getUserId());
        r.setAmount(p.getAmount());
        r.setMethod(p.getMethod());
        r.setStatus(p.getStatus().name());
        r.setTransactionRef(p.getTransactionRef());
        r.setFailureReason(p.getFailureReason());
        r.setCreatedAt(p.getCreatedAt());
        r.setMessage(message);
        return r;
    }
}
