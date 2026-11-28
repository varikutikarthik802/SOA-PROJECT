package com.ps004.notification.repository;

import com.ps004.notification.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Notification> findByUserIdAndReadFlag(Long userId, Boolean readFlag);
    long countByUserIdAndReadFlag(Long userId, Boolean readFlag);
}
