package com.ps004.room.service;

import com.ps004.room.dto.RoomDTO;
import com.ps004.room.entity.Room;
import com.ps004.room.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;

    @Transactional
    public RoomDTO.Response createRoom(RoomDTO.CreateRequest request) {
        Room room = Room.builder()
                .propertyId(request.getPropertyId())
                .roomNumber(request.getRoomNumber())
                .roomType(request.getRoomType())
                .pricePerNight(request.getPricePerNight())
                .capacity(request.getCapacity())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .amenities(request.getAmenities())
                .available(true)
                .build();
        return RoomDTO.Response.from(roomRepository.save(room));
    }

    public List<RoomDTO.Response> getRoomsByProperty(Long propertyId) {
        return roomRepository.findByPropertyId(propertyId)
                .stream().map(RoomDTO.Response::from).collect(Collectors.toList());
    }

    public List<RoomDTO.Response> getAvailableRoomsByProperty(Long propertyId) {
        return roomRepository.findByPropertyIdAndAvailable(propertyId, true)
                .stream().map(RoomDTO.Response::from).collect(Collectors.toList());
    }

    public RoomDTO.Response getById(Long id) {
        return roomRepository.findById(id)
                .map(RoomDTO.Response::from)
                .orElseThrow(() -> new RuntimeException("Room not found: " + id));
    }

    @Transactional
    public RoomDTO.Response updateRoom(Long id, RoomDTO.CreateRequest request) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found: " + id));
        room.setRoomNumber(request.getRoomNumber());
        room.setRoomType(request.getRoomType());
        room.setPricePerNight(request.getPricePerNight());
        room.setCapacity(request.getCapacity());
        room.setDescription(request.getDescription());
        room.setImageUrl(request.getImageUrl());
        room.setAmenities(request.getAmenities());
        return RoomDTO.Response.from(roomRepository.save(room));
    }

    @Transactional
    public void setAvailability(Long id, Boolean available) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found: " + id));
        room.setAvailable(available);
        roomRepository.save(room);
    }

    @Transactional
    public void deleteRoom(Long id) {
        roomRepository.deleteById(id);
    }
}
