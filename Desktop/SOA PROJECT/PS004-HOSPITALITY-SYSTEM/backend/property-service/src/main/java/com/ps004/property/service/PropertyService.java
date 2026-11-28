package com.ps004.property.service;

import com.ps004.property.dto.PropertyDTO;
import com.ps004.property.entity.Property;
import com.ps004.property.repository.PropertyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PropertyService {

    private final PropertyRepository propertyRepository;

    @Transactional
    public PropertyDTO.Response createProperty(Long ownerId, PropertyDTO.CreateRequest request) {
        Property property = Property.builder()
                .ownerId(ownerId)
                .name(request.getName())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .country(request.getCountry())
                .zipCode(request.getZipCode())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .phone(request.getPhone())
                .email(request.getEmail())
                .totalRooms(request.getTotalRooms())
                .status(Property.Status.PENDING)
                .build();
        return PropertyDTO.Response.from(propertyRepository.save(property));
    }

    public List<PropertyDTO.Response> getAllApproved() {
        return propertyRepository.findByStatus(Property.Status.APPROVED)
                .stream().map(PropertyDTO.Response::from).collect(Collectors.toList());
    }

    public List<PropertyDTO.Response> getAllForAdmin() {
        return propertyRepository.findAll()
                .stream().map(PropertyDTO.Response::from).collect(Collectors.toList());
    }

    public List<PropertyDTO.Response> getByOwner(Long ownerId) {
        return propertyRepository.findByOwnerId(ownerId)
                .stream().map(PropertyDTO.Response::from).collect(Collectors.toList());
    }

    public PropertyDTO.Response getById(Long id) {
        return propertyRepository.findById(id)
                .map(PropertyDTO.Response::from)
                .orElseThrow(() -> new RuntimeException("Property not found: " + id));
    }

    public List<PropertyDTO.Response> searchByCity(String city) {
        if (city == null || city.trim().isEmpty()) {
            return getAllApproved();
        }
        return propertyRepository.searchApprovedProperties(city.trim())
                .stream().map(PropertyDTO.Response::from).collect(Collectors.toList());
    }

    @Transactional
    public PropertyDTO.Response updateProperty(Long id, Long ownerId, PropertyDTO.CreateRequest request) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found: " + id));
        if (!property.getOwnerId().equals(ownerId)) {
            throw new RuntimeException("Unauthorized: You do not own this property");
        }
        property.setName(request.getName());
        property.setAddress(request.getAddress());
        property.setCity(request.getCity());
        property.setState(request.getState());
        property.setCountry(request.getCountry());
        property.setDescription(request.getDescription());
        property.setImageUrl(request.getImageUrl());
        property.setPhone(request.getPhone());
        property.setEmail(request.getEmail());
        property.setTotalRooms(request.getTotalRooms());
        return PropertyDTO.Response.from(propertyRepository.save(property));
    }

    @Transactional
    public void deleteProperty(Long id, Long ownerId, String role) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found: " + id));
        if (!"ADMIN".equals(role) && !property.getOwnerId().equals(ownerId)) {
            throw new RuntimeException("Unauthorized");
        }
        propertyRepository.delete(property);
    }

    @Transactional
    public PropertyDTO.Response updateStatus(Long id, String status) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found: " + id));
        property.setStatus(Property.Status.valueOf(status.toUpperCase()));
        return PropertyDTO.Response.from(propertyRepository.save(property));
    }
}
