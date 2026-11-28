package com.ps004.property.repository;

import com.ps004.property.entity.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {
    List<Property> findByOwnerId(Long ownerId);
    List<Property> findByStatus(Property.Status status);
    List<Property> findByCityIgnoreCaseAndStatus(String city, Property.Status status);
    List<Property> findByNameContainingIgnoreCaseAndStatus(String name, Property.Status status);

    @Query("SELECT p FROM Property p WHERE p.status = 'APPROVED' AND (" +
           "LOWER(p.city) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(p.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(p.address) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(p.state) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Property> searchApprovedProperties(@Param("query") String query);
}
