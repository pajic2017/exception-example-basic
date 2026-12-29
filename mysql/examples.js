const examples = {
  "1": [
    "-- MySQL 8.4. Run once in a fresh connection with a practice database selected.\n-- All tables are temporary. Keep this connection open through lesson 7.\nCREATE TEMPORARY TABLE drinks (\n    id INT PRIMARY KEY,\n    name VARCHAR(40) NOT NULL,\n    price DECIMAL(6,2) NOT NULL\n) ENGINE=InnoDB;\n\nINSERT INTO drinks (id, name, price) VALUES\n    (1, 'Tea', 2.00),\n    (2, 'Coffee', 3.50),\n    (3, 'Cocoa', 4.00);\n\nCREATE TEMPORARY TABLE sales (\n    id INT PRIMARY KEY,\n    drink_id INT NOT NULL,\n    cups INT NOT NULL\n) ENGINE=InnoDB;\n\nINSERT INTO sales (id, drink_id, cups) VALUES\n    (1, 1, 2), (2, 2, 1), (3, 1, 3), (4, 3, 2);\n\nSELECT * FROM drinks ORDER BY id;",
    "+----+--------+-------+\n| id | name   | price |\n+----+--------+-------+\n|  1 | Tea    |  2.00 |\n|  2 | Coffee |  3.50 |\n|  3 | Cocoa  |  4.00 |\n+----+--------+-------+"
  ],
  "2": [
    "SELECT name, price * 2 AS pair_price\nFROM drinks\nORDER BY id;",
    "+--------+------------+\n| name   | pair_price |\n+--------+------------+\n| Tea    |       4.00 |\n| Coffee |       7.00 |\n| Cocoa  |       8.00 |\n+--------+------------+"
  ],
  "3": [
    "SELECT name, price\nFROM drinks\nWHERE price >= 3.00\nORDER BY price ASC, id\nLIMIT 1;",
    "+--------+-------+\n| name   | price |\n+--------+-------+\n| Coffee |  3.50 |\n+--------+-------+"
  ],
  "4": [
    "START TRANSACTION;\nINSERT INTO drinks (id, name, price)\nVALUES (4, 'Mocha', 5.00);\nUPDATE drinks SET price = 4.50 WHERE id = 4;\nSELECT name, price FROM drinks WHERE id = 4;\nDELETE FROM drinks WHERE id = 4;\nROLLBACK;",
    "+-------+-------+\n| name  | price |\n+-------+-------+\n| Mocha |  4.50 |\n+-------+-------+"
  ],
  "5": [
    "SELECT drink_id, COUNT(*) AS orders, SUM(cups) AS cups_sold\nFROM sales\nGROUP BY drink_id\nORDER BY drink_id;",
    "+----------+--------+-----------+\n| drink_id | orders | cups_sold |\n+----------+--------+-----------+\n|        1 |      2 |         5 |\n|        2 |      1 |         1 |\n|        3 |      1 |         2 |\n+----------+--------+-----------+"
  ],
  "6": [
    "SELECT s.id, d.name, s.cups\nFROM sales AS s\nJOIN drinks AS d ON s.drink_id = d.id\nORDER BY s.id;",
    "+----+--------+------+\n| id | name   | cups |\n+----+--------+------+\n|  1 | Tea    |    2 |\n|  2 | Coffee |    1 |\n|  3 | Tea    |    3 |\n|  4 | Cocoa  |    2 |\n+----+--------+------+"
  ],
  "7": [
    "SELECT d.name, SUM(s.cups * d.price) AS revenue\nFROM sales AS s\nJOIN drinks AS d ON s.drink_id = d.id\nGROUP BY d.id, d.name\nORDER BY revenue DESC, d.id;",
    "+--------+---------+\n| name   | revenue |\n+--------+---------+\n| Tea    |   10.00 |\n| Cocoa  |    8.00 |\n| Coffee |    3.50 |\n+--------+---------+"
  ]
};
