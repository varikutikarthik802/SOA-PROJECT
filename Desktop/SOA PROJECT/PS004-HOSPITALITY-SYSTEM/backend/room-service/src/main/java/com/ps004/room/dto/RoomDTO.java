package com.ps004.room.dto;

import com.ps004.room.entity.Room;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class RoomDTO {

    @Data
    public static class CreateRequest {
        @NotNull private Long propertyId;
        @NotBlank private String roomNumber;
        @NotBlank private String roomType;
        @NotNull @Positive private BigDecimal pricePerNight;
        private Integer capacity;
        private String description;
        private String imageUrl;
        private String amenities;
    }

    @Data
    public static class Response {
        private Long id;
        private Long propertyId;
        private String roomNumber;
        private String roomType;
        private BigDecimal pricePerNight;
        private Integer capacity;
        private String description;
        private String imageUrl;
        private String amenities;
        private Boolean available;
        private LocalDateTime createdAt;

        public static Response from(Room r) {
            Response resp = new Response();
            resp.id = r.getId();
            resp.propertyId = r.getPropertyId();
            resp.roomNumber = r.getRoomNumber();
            resp.roomType = r.getRoomType();
            resp.pricePerNight = r.getPricePerNight();
            resp.capacity = r.getCapacity();
            resp.description = r.getDescription();
            resp.imageUrl = r.getImageUrl();
            resp.amenities = r.getAmenities();
            resp.available = r.getAvailable();
            resp.createdAt = r.getCreatedAt();
            return resp;
        }
    }
}
