-- ============================================================
-- PS004 Seed Data Script
-- Populates demo users, properties, rooms, reservations, payments, and notifications
-- ============================================================

-- Connect to auth_db and insert demo accounts
-- Passwords are all BCrypt hash for: admin123, owner123, customer123
\connect auth_db;

INSERT INTO users (id, username, email, password, full_name, phone, role, enabled, created_at, updated_at)
VALUES 
(1, 'admin', 'admin@stayease.com', '$2a$10$wK1k6YfJvBf2j4GfDfq96uE3uGvh7Yp2k97A44dM3G386L5465jSm', 'Administrator', '+91 9000000001', 'ADMIN', true, NOW(), NOW()),
(2, 'hotelowner', 'owner@stayease.com', '$2a$10$wK1k6YfJvBf2j4GfDfq96uE3uGvh7Yp2k97A44dM3G386L5465jSm', 'Rajesh Sharma', '+91 9000000002', 'OWNER', true, NOW(), NOW()),
(3, 'traveler', 'customer@stayease.com', '$2a$10$wK1k6YfJvBf2j4GfDfq96uE3uGvh7Yp2k97A44dM3G386L5465jSm', 'Ananya Patel', '+91 9000000003', 'CUSTOMER', true, NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Connect to property_db
\connect property_db;

INSERT INTO properties (id, owner_id, name, address, city, state, country, zip_code, description, image_url, phone, email, rating, total_rooms, status, created_at, updated_at)
VALUES
(1, 2, 'The Grand Palace Hotel', '12 Heritage Marg, Fort', 'Mumbai', 'Maharashtra', 'India', '400001', 'Luxury 5-star heritage property overlooking the Arabian Sea, featuring fine dining, spa, and seaside pool.', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&fit=crop', '+91 22 22001122', 'info@grandpalace.com', 4.8, 45, 'APPROVED', NOW(), NOW()),
(2, 2, 'Ocean Breeze Resort & Spa', 'Candolim Beach Road', 'Goa', 'Goa', 'India', '403515', 'Tropical beachfront haven with direct beach access, outdoor cabanas, and fresh local seafood cuisine.', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&fit=crop', '+91 832 2489000', 'stay@oceanbreeze.com', 4.6, 30, 'APPROVED', NOW(), NOW()),
(3, 2, 'Himalayan Pine Retreat', 'Mall Road', 'Shimla', 'Himachal Pradesh', 'India', '171001', 'Cozy mountain hideaway nestled in dense deodar woods with panoramic views of snow-capped peaks.', 'https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&fit=crop', '+91 177 2650000', 'contact@himalayanretreat.com', 4.7, 20, 'APPROVED', NOW(), NOW()),
(4, 2, 'The Imperial Connaught Suites', 'Janpath Road, Connaught Place', 'Delhi', 'Delhi', 'India', '110001', 'Iconic colonial-era luxury hotel in central New Delhi with lush lawns, royal suites, and curated dining.', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&fit=crop', '+91 11 23341234', 'stay@imperialdelhi.com', 4.9, 50, 'APPROVED', NOW(), NOW()),
(5, 2, 'Garden City Business & Spa Hotel', 'MG Road, Indiranagar', 'Bengaluru', 'Karnataka', 'India', '560001', 'Modern urban sanctuary in the heart of Bengaluru with rooftop pool, co-working lounge, and botanical courtyard.', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&fit=crop', '+91 80 41122334', 'desk@gardencityblr.com', 4.7, 40, 'APPROVED', NOW(), NOW()),
(6, 2, 'Banjara Hills Royal Residency', 'Road No. 12, Banjara Hills', 'Hyderabad', 'Telangana', 'India', '500034', 'Contemporary Nizami-inspired hospitality featuring skyline suites, authentic Deccani cuisine, and wellness spa.', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&fit=crop', '+91 40 23358899', 'hello@banjarahillsroyal.com', 4.6, 35, 'APPROVED', NOW(), NOW()),
(7, 2, 'Marina Bay Coastal Retreat', 'Kamarajar Salai, Mylapore', 'Chennai', 'Tamil Nadu', 'India', '600004', 'Breezy coastal hotel minutes from Marina Beach offering South Indian fine dining and infinity sea views.', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&fit=crop', '+91 44 24987766', 'info@marinabaychennai.com', 4.5, 28, 'APPROVED', NOW(), NOW()),
(8, 2, 'Park Street Heritage Manor', '45 Park Street', 'Kolkata', 'West Bengal', 'India', '700016', 'Elegant boutique manor blending Victorian architecture with warm Bengali hospitality and jazz lounge.', 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&fit=crop', '+91 33 22294455', 'stay@parkstreetmanor.com', 4.6, 24, 'APPROVED', NOW(), NOW()),
(9, 2, 'Pink City Haveli & Spa', 'MI Road, C-Scheme', 'Jaipur', 'Rajasthan', 'India', '302001', 'Restored Rajasthani haveli with sandstone courtyards, rooftop folk evenings, and Ayurvedic spa.', 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&fit=crop', '+91 141 2379900', 'royal@pinkcityhaveli.com', 4.8, 32, 'APPROVED', NOW(), NOW()),
(10, 2, 'Lake Pichola Royal Palace', 'Pichola Lakefront', 'Udaipur', 'Rajasthan', 'India', '313001', 'Romantic lakeside palace hotel offering private boat transfers, sunset terraces, and heritage suites.', 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&fit=crop', '+91 294 2431100', 'concierge@lakepicholapalace.com', 4.9, 26, 'APPROVED', NOW(), NOW()),
(11, 2, 'Koregaon Park Boutique Stay', 'Lane 7, Koregaon Park', 'Pune', 'Maharashtra', 'India', '411001', 'Leafy boutique hotel surrounded by cafes and wellness studios, ideal for leisure and executive stays.', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&fit=crop', '+91 20 26158800', 'hello@kpboutiquepune.com', 4.5, 22, 'APPROVED', NOW(), NOW()),
(12, 2, 'Fort Kochi Backwater Villa', 'Princess Street, Fort Kochi', 'Kochi', 'Kerala', 'India', '682001', 'Serene spice-route heritage villa overlooking Arabian Sea waters with traditional Kerala cuisine.', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&fit=crop', '+91 484 2216677', 'stay@fortkochivilla.com', 4.7, 18, 'APPROVED', NOW(), NOW()),
(13, 2, 'Guntur Grand Heritage & Hostel', 'Brodipet Main Road, 4th Lane', 'Guntur', 'Andhra Pradesh', 'India', '522002', 'Central Guntur stay offering comfortable hotel suites and budget-friendly student/traveler hostel dorms near railway station.', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&fit=crop', '+91 863 2234500', 'stay@gunturgrandhostel.com', 4.6, 36, 'APPROVED', NOW(), NOW()),
(14, 2, 'Lakshmipuram Comfort Hostel & Inn', 'Lakshmipuram Main Road', 'Guntur', 'Andhra Pradesh', 'India', '522007', 'Clean, modern hostel and executive rooms in Guntur with high-speed Wi-Fi, home-style Andhra meals, and 24/7 security.', 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&fit=crop', '+91 863 2356789', 'desk@lakshmipuramhostel.com', 4.5, 28, 'APPROVED', NOW(), NOW()),
(15, 2, 'Amaravati Gateway Hostel & Suites', 'NH-16, Mangalagiri - Tadepalli Bypass', 'Guntur', 'Andhra Pradesh', 'India', '522503', 'Convenient stay between Guntur and Vijayawada near KL University & AIIMS Mangalagiri, featuring hostel bunks and deluxe rooms.', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&fit=crop', '+91 8645 245600', 'info@amaravatigateway.com', 4.7, 40, 'APPROVED', NOW(), NOW()),
(16, 2, 'Krishna Riverfront Hotel & Hostel', 'MG Road, Benz Circle', 'Vijayawada', 'Andhra Pradesh', 'India', '520010', 'Prime Vijayawada hotel and backpacker hostel near Benz Circle with rooftop dining, AC dorms, and river views.', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&fit=crop', '+91 866 2478900', 'stay@krishnariverfront.com', 4.7, 42, 'APPROVED', NOW(), NOW()),
(17, 2, 'Kanaka Durga Residency & Hostel', 'Governorpet, Eluru Road', 'Vijayawada', 'Andhra Pradesh', 'India', '520002', 'Walkable from Vijayawada Junction and bus terminal, offering cozy hostel beds, family rooms, and South Indian breakfast.', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&fit=crop', '+91 866 2571122', 'hello@kanakadurgaresidency.com', 4.5, 34, 'APPROVED', NOW(), NOW()),
(18, 2, 'Patamata Urban Hostel & Stay', 'Auto Nagar Road, Patamata', 'Vijayawada', 'Andhra Pradesh', 'India', '520007', 'Modern co-living hostel and business stay in Vijayawada with fiber Wi-Fi, study pods, and laundry.', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&fit=crop', '+91 866 2554433', 'stay@patamatahostel.com', 4.6, 30, 'APPROVED', NOW(), NOW()),
(19, 2, 'Tenali Canal Side Hostel & Inn', 'Bose Road, Gandhi Chowk', 'Tenali', 'Andhra Pradesh', 'India', '522201', 'Peaceful town stay in Tenali with clean hostel rooms, AC suites, and easy rail access to Guntur and Vijayawada.', 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&fit=crop', '+91 8644 223344', 'stay@tenalihostel.com', 4.4, 20, 'APPROVED', NOW(), NOW()),
(20, 2, 'Mangalagiri Hill View Hostel', 'Main Road, Near Panakala Temple', 'Mangalagiri', 'Andhra Pradesh', 'India', '522503', 'Affordable student & pilgrim hostel in Mangalagiri town with Wi-Fi, parking, and pure veg dining.', 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&fit=crop', '+91 8645 231100', 'info@mangalagirihostel.com', 4.5, 24, 'APPROVED', NOW(), NOW()),
(21, 2, 'Vizag Rushikonda Beach Hostel', 'Beach Road, Rushikonda', 'Visakhapatnam', 'Andhra Pradesh', 'India', '530045', 'Oceanfront hostel and resort in Visakhapatnam with surf vibes, sea-view balconies, and cafe.', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&fit=crop', '+91 891 2790100', 'stay@vizagbeachhostel.com', 4.8, 38, 'APPROVED', NOW(), NOW()),
(22, 2, 'Tirumala Foothills Stay & Hostel', 'Alipiri Bypass Road', 'Tirupati', 'Andhra Pradesh', 'India', '517501', 'Serene pilgrim and family hotel/hostel in Tirupati offering early morning temple shuttles and spacious suites.', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&fit=crop', '+91 877 2245600', 'stay@tirupatifoothills.com', 4.7, 45, 'APPROVED', NOW(), NOW()),
(23, 2, 'Godavari Bridge View Hostel', 'Pushkar Ghat Road', 'Rajahmundry', 'Andhra Pradesh', 'India', '533101', 'Riverside hotel & hostel overlooking the Godavari in Rajahmundry with boat tour desk.', 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&fit=crop', '+91 883 2445566', 'stay@godavarihostel.com', 4.5, 26, 'APPROVED', NOW(), NOW()),
(24, 2, 'Kakinada Port Town Hostel & Inn', 'Main Road, Suryaraopet', 'Kakinada', 'Andhra Pradesh', 'India', '533001', 'Comfortable town stay in Kakinada near Hope Island ferry and coastal seafood eateries.', 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&fit=crop', '+91 884 2367788', 'info@kakinadahostel.com', 4.4, 22, 'APPROVED', NOW(), NOW()),
(25, 2, 'Nellore Pennar Residency & Hostel', 'Grand Trunk Road', 'Nellore', 'Andhra Pradesh', 'India', '524001', 'Clean highway & city-center hostel and hotel in Nellore with 24-hour check-in.', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&fit=crop', '+91 861 2324455', 'stay@nelloreresidency.com', 4.4, 25, 'APPROVED', NOW(), NOW()),
(26, 2, 'Kurnool Fort Heritage Hostel', 'Konda Reddy Fort Road', 'Kurnool', 'Andhra Pradesh', 'India', '518001', 'Heritage-area hostel and family inn in Kurnool with AC rooms and local Rayalaseema dining.', 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&fit=crop', '+91 8518 223344', 'stay@kurnoolhostel.com', 4.5, 20, 'APPROVED', NOW(), NOW()),
(27, 2, 'Warangal Kakatiya Hostel & Suites', 'Hanamkonda Main Road', 'Warangal', 'Telangana', 'India', '506001', 'Modern hostel and hotel near Thousand Pillar Temple and NIT Warangal.', 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&fit=crop', '+91 870 2456677', 'info@warangalhostel.com', 4.6, 28, 'APPROVED', NOW(), NOW()),
(28, 2, 'Mysuru Palace Backpacker Hostel', 'Sayyaji Rao Road', 'Mysuru', 'Karnataka', 'India', '570001', 'Charming hostel & boutique stay minutes from Mysuru Palace with courtyard cafe.', 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&fit=crop', '+91 821 2421100', 'stay@mysuruhostel.com', 4.7, 26, 'APPROVED', NOW(), NOW()),
(29, 2, 'Coimbatore Race Course Hostel', 'Race Course Road', 'Coimbatore', 'Tamil Nadu', 'India', '641018', 'Tree-lined executive hostel & stay in Coimbatore ideal for students and business travelers.', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&fit=crop', '+91 422 2223344', 'stay@coimbatorehostel.com', 4.6, 30, 'APPROVED', NOW(), NOW()),
(30, 2, 'Varanasi Ganga Ghat Hostel', 'Dashashwamedh Road', 'Varanasi', 'Uttar Pradesh', 'India', '221001', 'Rooftop river-view hostel and heritage rooms steps from the Ganga ghats.', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&fit=crop', '+91 542 2401122', 'stay@varanasihostel.com', 4.8, 24, 'APPROVED', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Connect to room_db
\connect room_db;

INSERT INTO rooms (id, property_id, room_number, room_type, price_per_night, capacity, description, image_url, amenities, available, created_at, updated_at)
VALUES
(1, 1, '101', 'DELUXE', 4500.00, 2, 'King size bed, city views, ensuite marble bathroom, high-speed Wi-Fi.', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&fit=crop', 'WiFi, AC, TV, Room Service, Mini Bar', true, NOW(), NOW()),
(2, 1, '201', 'SUITE', 8500.00, 3, 'Spacious royal suite with separate living area, ocean view balcony, and complimentary breakfast.', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&fit=crop', 'Ocean View, Balcony, WiFi, Bathtub, Breakfast', true, NOW(), NOW()),
(3, 2, 'B10', 'DOUBLE', 3800.00, 2, 'Airy beachside cottage room with veranda and hammock setup.', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&fit=crop', 'Beach Access, AC, WiFi, Breakfast', true, NOW(), NOW()),
(4, 3, 'M01', 'DELUXE', 3200.00, 2, 'Wooden interior mountain room equipped with fireplace and hot beverage station.', 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&fit=crop', 'Fireplace, Mountain View, Heater, WiFi', true, NOW(), NOW()),
(5, 4, 'D101', 'DELUXE', 5200.00, 2, 'Heritage deluxe room with plush bedding, work desk, and courtyard view.', 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&fit=crop', 'WiFi, AC, Breakfast, Work Desk, Mini Bar', true, NOW(), NOW()),
(6, 4, 'D205', 'SUITE', 9800.00, 4, 'Presidential Connaught Suite with private lounge and airport chauffeur service.', 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&fit=crop', 'Lounge, Butler, WiFi, Spa Access, Breakfast', true, NOW(), NOW()),
(7, 5, 'BLR-102', 'SINGLE', 3400.00, 1, 'Smart business room with ergonomic chair, fast fiber Wi-Fi, and espresso machine.', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&fit=crop', 'Fiber WiFi, AC, Work Desk, Coffee Maker', true, NOW(), NOW()),
(8, 5, 'BLR-301', 'SUITE', 7200.00, 3, 'Garden-facing executive suite with terrace and pool access.', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&fit=crop', 'Pool Access, Terrace, WiFi, Breakfast, Gym', true, NOW(), NOW()),
(9, 6, 'HYD-11', 'DELUXE', 4100.00, 2, 'Elegant Banjara Hills room with city skyline view and plush king bed.', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&fit=crop', 'City View, WiFi, AC, TV, Breakfast', true, NOW(), NOW()),
(10, 6, 'HYD-22', 'FAMILY', 6900.00, 4, 'Spacious family suite with twin bedrooms and dining alcove.', 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&fit=crop', '2 Bedrooms, WiFi, AC, Breakfast, Parking', true, NOW(), NOW()),
(11, 7, 'CHN-104', 'DOUBLE', 3900.00, 2, 'Sunlit coastal room with partial Bay of Bengal view.', 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&fit=crop', 'Sea Breeze, AC, WiFi, Breakfast', true, NOW(), NOW()),
(12, 8, 'KOL-201', 'DELUXE', 4300.00, 2, 'Classic Park Street room with teakwood furniture and heritage charm.', 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&fit=crop', 'Heritage Decor, WiFi, AC, Room Service', true, NOW(), NOW()),
(13, 9, 'JAI-101', 'DELUXE', 4800.00, 2, 'Hand-painted Rajasthani fresco room opening onto the central courtyard.', 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&fit=crop', 'Courtyard View, WiFi, AC, Breakfast, Pool', true, NOW(), NOW()),
(14, 9, 'JAI-301', 'SUITE', 8900.00, 3, 'Royal Maharani Suite with private jharokha balcony and soaking tub.', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&fit=crop', 'Balcony, Bathtub, WiFi, Breakfast, Spa', true, NOW(), NOW()),
(15, 10, 'UDR-108', 'SUITE', 9500.00, 2, 'Lakefront suite with panoramic Lake Pichola views and private dining deck.', 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&fit=crop', 'Lake View, Private Deck, Boat Transfer, Breakfast', true, NOW(), NOW()),
(16, 11, 'PUN-105', 'DOUBLE', 3500.00, 2, 'Calm garden-facing room in Koregaon Park with organic bath amenities.', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&fit=crop', 'Garden View, WiFi, AC, Breakfast', true, NOW(), NOW()),
(17, 12, 'KOC-102', 'DELUXE', 4600.00, 2, 'Spice-route heritage room with four-poster bed and private sit-out.', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&fit=crop', 'Backwater View, WiFi, AC, Kerala Breakfast', true, NOW(), NOW()),
(18, 13, 'GNT-H1', 'SINGLE', 850.00, 1, 'Clean AC hostel pod/single room in Brodipet, Guntur with locker, study lamp, and Wi-Fi.', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&fit=crop', 'Hostel, WiFi, AC, Locker, Breakfast', true, NOW(), NOW()),
(19, 13, 'GNT-202', 'DELUXE', 2400.00, 2, 'Spacious Guntur heritage deluxe room with king bed and complimentary Andhra breakfast.', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&fit=crop', 'WiFi, AC, TV, Breakfast, Parking', true, NOW(), NOW()),
(20, 14, 'GNT-L1', 'SINGLE', 750.00, 1, 'Student & traveler hostel bed in Lakshmipuram, Guntur with 3-time meals option.', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&fit=crop', 'Hostel, WiFi, Study Desk, Laundry', true, NOW(), NOW()),
(21, 14, 'GNT-L2', 'DOUBLE', 1900.00, 2, 'Twin sharing AC room in Lakshmipuram with attached bath and balcony.', 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&fit=crop', 'WiFi, AC, Attached Bath, 24/7 Security', true, NOW(), NOW()),
(22, 15, 'AMG-101', 'SINGLE', 950.00, 1, 'AC hostel room near KL University & Mangalagiri highway with fast fiber Wi-Fi.', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&fit=crop', 'Hostel, Fiber WiFi, AC, Shuttle', true, NOW(), NOW()),
(23, 15, 'AMG-301', 'SUITE', 3600.00, 3, 'Executive highway suite between Guntur & Vijayawada.', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&fit=crop', 'WiFi, AC, Breakfast, Parking', true, NOW(), NOW()),
(24, 16, 'VJA-H1', 'SINGLE', 900.00, 1, 'Benz Circle AC hostel bunk/single room with rooftop lounge access.', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&fit=crop', 'Hostel, Rooftop Lounge, WiFi, AC', true, NOW(), NOW()),
(25, 16, 'VJA-201', 'DELUXE', 3200.00, 2, 'Krishna river-facing deluxe room in central Vijayawada.', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&fit=crop', 'River View, WiFi, AC, Breakfast', true, NOW(), NOW()),
(26, 17, 'VJA-K1', 'DOUBLE', 1650.00, 2, 'Budget twin hostel/residency room near Vijayawada Junction.', 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&fit=crop', 'Hostel, WiFi, AC, Near Railway Station', true, NOW(), NOW()),
(27, 18, 'VJA-P1', 'SINGLE', 890.00, 1, 'Co-living hostel room in Patamata with study pod and high-speed Wi-Fi.', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&fit=crop', 'Hostel, Study Pod, Fiber WiFi, Laundry', true, NOW(), NOW()),
(28, 19, 'TEN-101', 'SINGLE', 700.00, 1, 'Clean Tenali town hostel room with Wi-Fi and homestyle meals.', 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&fit=crop', 'Hostel, WiFi, AC, Breakfast', true, NOW(), NOW()),
(29, 20, 'MNG-101', 'DOUBLE', 1350.00, 2, 'Mangalagiri town hostel & pilgrim twin room near temple road.', 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&fit=crop', 'Hostel, WiFi, AC, Parking', true, NOW(), NOW()),
(30, 21, 'VIZ-101', 'DELUXE', 3400.00, 2, 'Rushikonda beach-view room and hostel suite in Visakhapatnam.', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&fit=crop', 'Beach View, WiFi, AC, Cafe', true, NOW(), NOW()),
(31, 22, 'TPT-101', 'FAMILY', 2800.00, 4, 'Spacious Tirupati family & pilgrim room with temple shuttle.', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&fit=crop', 'Family Room, WiFi, AC, Shuttle', true, NOW(), NOW()),
(32, 23, 'RJY-101', 'DOUBLE', 2100.00, 2, 'Godavari river-view room in Rajahmundry.', 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&fit=crop', 'River View, WiFi, AC, Breakfast', true, NOW(), NOW()),
(33, 24, 'KKD-101', 'SINGLE', 950.00, 1, 'Kakinada town hostel room with fast Wi-Fi.', 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&fit=crop', 'Hostel, WiFi, AC', true, NOW(), NOW()),
(34, 25, 'NLR-101', 'DOUBLE', 1700.00, 2, 'Nellore city-center hostel & hotel room.', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&fit=crop', 'WiFi, AC, 24h Check-in', true, NOW(), NOW()),
(35, 26, 'KNL-101', 'DOUBLE', 1600.00, 2, 'Kurnool heritage town hostel room.', 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&fit=crop', 'Hostel, WiFi, AC', true, NOW(), NOW()),
(36, 27, 'WGL-101', 'SINGLE', 900.00, 1, 'Warangal student & traveler hostel room.', 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&fit=crop', 'Hostel, WiFi, AC', true, NOW(), NOW()),
(37, 28, 'MYS-101', 'DOUBLE', 2200.00, 2, 'Mysuru courtyard hostel & boutique room.', 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&fit=crop', 'Hostel, Cafe, WiFi, AC', true, NOW(), NOW()),
(38, 29, 'CBE-101', 'SINGLE', 1100.00, 1, 'Coimbatore Race Course executive hostel room.', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&fit=crop', 'Hostel, WiFi, AC, Gym', true, NOW(), NOW()),
(39, 30, 'VNS-101', 'DOUBLE', 1950.00, 2, 'Varanasi ghat-view hostel & heritage room.', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&fit=crop', 'Ghat View, WiFi, Rooftop', true, NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Connect to reservation_db
\connect reservation_db;

INSERT INTO reservations (id, customer_id, room_id, property_id, check_in, check_out, total_amount, status, guest_name, guest_email, guest_phone, special_requests, created_at, updated_at)
VALUES
(1, 3, 1, 1, '2026-12-10', '2026-12-12', 9000.00, 'CONFIRMED', 'Ananya Patel', 'customer@stayease.com', '+91 9000000003', 'Late check-in requested (after 8 PM)', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Connect to payment_db
\connect payment_db;

INSERT INTO payments (id, reservation_id, user_id, amount, method, status, transaction_ref, failure_reason, created_at)
VALUES
(1, 1, 3, 9000.00, 'CREDIT_CARD', 'SUCCESS', 'TXN-984A2C558F10', NULL, NOW())
ON CONFLICT (id) DO NOTHING;

-- Connect to notification_db
\connect notification_db;

INSERT INTO notifications (id, user_id, type, title, message, read_flag, created_at)
VALUES
(1, 3, 'BOOKING_CONFIRMED', 'Booking Confirmed!', 'Your reservation #1 for The Grand Palace Hotel has been confirmed.', false, NOW()),
(2, 3, 'PAYMENT_SUCCESS', 'Payment Received', 'Payment of ₹9,000 for reservation #1 was processed successfully.', true, NOW())
ON CONFLICT (id) DO NOTHING;

\echo '✅ Sample data successfully populated for all 6 microservice databases!'
