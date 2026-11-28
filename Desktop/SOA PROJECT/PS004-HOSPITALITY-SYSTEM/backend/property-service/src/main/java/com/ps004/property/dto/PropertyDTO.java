package com.ps004.property.dto;

import com.ps004.property.entity.Property;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

public class PropertyDTO {

    @Data
    public static class CreateRequest {
        @NotBlank private String name;
        @NotBlank private String address;
        @NotBlank private String city;
        private String state;
        private String country;
        private String zipCode;
        private String description;
        private String imageUrl;
        private String phone;
        private String email;
        private Integer totalRooms;
    }

    @Data
    public static class Response {
        private Long id;
        private Long ownerId;
        private String name;
        private String address;
        private String city;
        private String state;
        private String country;
        private String zipCode;
        private String description;
        private String imageUrl;
        private String phone;
        private String email;
        private Double rating;
        private Integer totalRooms;
        private String status;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public static Response from(Property p) {
            Response r = new Response();
            r.id = p.getId();
            r.ownerId = p.getOwnerId();
            r.name = p.getName();
            r.address = p.getAddress();
            r.city = p.getCity();
            r.state = p.getState();
            r.country = p.getCountry();
            r.zipCode = p.getZipCode();
            r.description = p.getDescription();
            r.imageUrl = p.getImageUrl();
            r.phone = p.getPhone();
            r.email = p.getEmail();
            r.rating = p.getRating();
            r.totalRooms = p.getTotalRooms();
            r.status = p.getStatus().name();
            r.createdAt = p.getCreatedAt();
            r.updatedAt = p.getUpdatedAt();
            return r;
        }
    }
}
