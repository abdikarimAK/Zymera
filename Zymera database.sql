-- Create the database 

CREATE DATABASE IF NOT EXISTS Zymera; 

USE Zymera; 

 

-- Create USER table 

CREATE TABLE USER ( 

    user_id INT AUTO_INCREMENT, 

    name VARCHAR(100) NOT NULL, 

    email VARCHAR(100) NOT NULL UNIQUE, 

    password VARCHAR(100) NOT NULL, 

    role VARCHAR(50) NOT NULL, 

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 

    CONSTRAINT PK_USER PRIMARY KEY (user_id) 

); 

 

-- Create PROPERTY table 

CREATE TABLE PROPERTY ( 

    property_id INT AUTO_INCREMENT, 

    owner_id INT NOT NULL, 

    title VARCHAR(255) NOT NULL, 

    description TEXT, 

    price_per_night FLOAT NOT NULL, 

    location VARCHAR(255) NOT NULL, 

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 

    CONSTRAINT PK_PROPERTY PRIMARY KEY (property_id), 

    CONSTRAINT FK_PROPERTY_OWNER FOREIGN KEY (owner_id) REFERENCES USER(user_id) 

        ON DELETE CASCADE ON UPDATE CASCADE 

); 

 

-- Create BOOKING table 

CREATE TABLE BOOKING ( 

    booking_id INT AUTO_INCREMENT, 

    user_id INT NOT NULL, 

    property_id INT NOT NULL, 

    start_date DATE NOT NULL, 

    end_date DATE NOT NULL, 

    total_price FLOAT NOT NULL, 

    is_accepted BOOLEAN DEFAULT FALSE, 

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 

    CONSTRAINT PK_BOOKING PRIMARY KEY (booking_id), 

    CONSTRAINT FK_BOOKING_USER FOREIGN KEY (user_id) REFERENCES USER(user_id) 

        ON DELETE CASCADE ON UPDATE CASCADE, 

    CONSTRAINT FK_BOOKING_PROPERTY FOREIGN KEY (property_id) REFERENCES PROPERTY(property_id) 

        ON DELETE CASCADE ON UPDATE CASCADE 

); 

 

-- Create REVIEW table 

CREATE TABLE REVIEW ( 

    review_id INT AUTO_INCREMENT, 

    user_id INT NOT NULL, 

    property_id INT NOT NULL, 

    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5), 

    comment TEXT, 

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 

    CONSTRAINT PK_REVIEW PRIMARY KEY (review_id), 

    CONSTRAINT FK_REVIEW_USER FOREIGN KEY (user_id) REFERENCES USER(user_id) 

        ON DELETE CASCADE ON UPDATE CASCADE, 

    CONSTRAINT FK_REVIEW_PROPERTY FOREIGN KEY (property_id) REFERENCES PROPERTY(property_id) 

        ON DELETE CASCADE ON UPDATE CASCADE 

); 

 

-- Create PROPERTY_IMAGE table 

CREATE TABLE PROPERTY_IMAGE ( 

    image_id INT AUTO_INCREMENT, 

    property_id INT NOT NULL, 

    image_url VARCHAR(255) NOT NULL, 

    CONSTRAINT PK_IMAGE PRIMARY KEY (image_id), 

    CONSTRAINT FK_IMAGE_PROPERTY FOREIGN KEY (property_id) REFERENCES PROPERTY(property_id) 

        ON DELETE CASCADE ON UPDATE CASCADE 

); 