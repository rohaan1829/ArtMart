-- Password is 'Password123' for all users (hashed using bcrypt)
-- Using a placeholder hash for example purposes. In real app, must be generated
INSERT INTO users (name, email, password, role) VALUES
('Artist One', 'artist@example.com', '$2b$10$YourHashedPasswordHere...', 'artist'),
('Buyer One', 'buyer@example.com', '$2b$10$YourHashedPasswordHere...', 'buyer');

INSERT INTO artworks (title, description, price, image_url, artist_id) VALUES
('Sunset Bliss', 'A beautiful sunset over the mountains.', 150.00, '/uploads/sample1.jpg', 1),
('Abstract Mind', 'An abstract representation of thoughts.', 200.50, '/uploads/sample2.jpg', 1);

INSERT INTO orders (buyer_id, artwork_id, status) VALUES
(2, 1, 'completed');

INSERT INTO reviews (artwork_id, reviewer_id, rating, comment) VALUES
(1, 2, 5, 'Absolutely loved it!');
