-- MySQL 8.4. Run once in a fresh connection with a practice database selected.
-- All tables are temporary. Keep this connection open through lesson 7.
CREATE TEMPORARY TABLE drinks (
    id INT PRIMARY KEY,
    name VARCHAR(40) NOT NULL,
    price DECIMAL(6,2) NOT NULL
) ENGINE=InnoDB;

INSERT INTO drinks (id, name, price) VALUES
    (1, 'Tea', 2.00),
    (2, 'Coffee', 3.50),
    (3, 'Cocoa', 4.00);

CREATE TEMPORARY TABLE sales (
    id INT PRIMARY KEY,
    drink_id INT NOT NULL,
    cups INT NOT NULL
) ENGINE=InnoDB;

INSERT INTO sales (id, drink_id, cups) VALUES
    (1, 1, 2), (2, 2, 1), (3, 1, 3), (4, 3, 2);

-- 1. Inspect the menu
SELECT * FROM drinks ORDER BY id;

-- 2. Choose columns and calculate a price
SELECT name, price * 2 AS pair_price
FROM drinks
ORDER BY id;

-- 3. Find the cheapest qualifying drink
SELECT name, price
FROM drinks
WHERE price >= 3.00
ORDER BY price ASC, id
LIMIT 1;

-- 4. Change data and undo the changes
START TRANSACTION;
INSERT INTO drinks (id, name, price)
VALUES (4, 'Mocha', 5.00);
UPDATE drinks SET price = 4.50 WHERE id = 4;
SELECT name, price FROM drinks WHERE id = 4;
DELETE FROM drinks WHERE id = 4;
ROLLBACK;

-- 5. Count orders and cups
SELECT drink_id, COUNT(*) AS orders, SUM(cups) AS cups_sold
FROM sales
GROUP BY drink_id
ORDER BY drink_id;

-- 6. Match each sale to a drink
SELECT s.id, d.name, s.cups
FROM sales AS s
JOIN drinks AS d ON s.drink_id = d.id
ORDER BY s.id;

-- 7. Report revenue by drink
SELECT d.name, SUM(s.cups * d.price) AS revenue
FROM sales AS s
JOIN drinks AS d ON s.drink_id = d.id
GROUP BY d.id, d.name
ORDER BY revenue DESC, d.id;
