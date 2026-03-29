-- Create Database
CREATE DATABASE IF NOT EXISTS buyer_portal;
USE buyer_portal;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'buyer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Properties Table
CREATE TABLE IF NOT EXISTS properties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  location VARCHAR(255) NOT NULL,
  price DECIMAL(12, 2) NOT NULL,
  description TEXT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Favourites Table
CREATE TABLE IF NOT EXISTS favourites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  property_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_property (user_id, property_id)
);

-- Sample Properties
INSERT INTO properties (title, location, price, description, image_url) VALUES
('Modern Apartment Downtown', 'Downtown, City Center', 500000, 'Beautiful 2BHK apartment with modern amenities', 'https://placehold.co/300x200?text=ModernApartment'),
('Cozy Studio Near Park', 'Green Park Area', 250000, 'Intimate studio apartment near central park', 'https://placehold.co/300x200?text=CozyStudio'),
('Luxury Penthouse', 'Skyline District', 1500000, 'Stunning penthouse with panoramic city views', 'https://placehold.co/300x200?text=Penthouse'),
('Comfortable Family Home', 'Suburban Area', 800000, 'Spacious 3BHK family home with garden', 'https://placehold.co/300x200?text=FamilyHome'),
('Beach Front Villa', 'Coastal Region', 2000000, 'Exclusive beachfront property with private access', 'https://placehold.co/300x200?text=BeachVilla');

-- Create indexes for better query performance
CREATE INDEX idx_user_id ON favourites(user_id);
CREATE INDEX idx_property_id ON favourites(property_id);
CREATE INDEX idx_user_email ON users(email);
