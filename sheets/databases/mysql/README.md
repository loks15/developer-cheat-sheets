# MySQL cheat sheet

<!-- generated:header -->
<a href="https://readmedaily.com/cheatsheets/mysql/"><img src="poster.svg" alt="MySQL cheat sheet poster: Tables, SELECT, inserts and updates, joins, grouping, window functions and indexes." width="100%"></a>

Tables, SELECT, inserts and updates, joins, grouping, window functions and indexes. 16 cards on one printable page ([open the poster](poster.svg)). Each card links to its full version on [ReadMe Daily](https://readmedaily.com/cheatsheets/mysql/), which has more examples and explanations.

**Contents:** [Getting started](#getting-started) · [Reading rows](#reading-rows) · [Changing rows](#changing-rows) · [Joins](#joins) · [Grouping and windows](#grouping-and-windows) · [Indexes and speed](#indexes-and-speed) · [Transactions and safety](#transactions-and-safety) · [Watch out](#watch-out)
<!-- /generated:header -->

## Getting started

### Connect

```sql
-- From a terminal:
-- mysql -u root -p
SHOW DATABASES;
USE shop;
SHOW TABLES;
DESCRIBE orders;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#connect)

### Create a table

```sql
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(100),
  created_at DATETIME
    DEFAULT CURRENT_TIMESTAMP
);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#create-a-table)

## Reading rows

### WHERE

```sql
SELECT name, email
FROM customers
WHERE created_at >= '2026-01-01'
  AND email LIKE '%@example.com'
  AND id IN (1, 2, 3);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#where)

### Order, limit and page

```sql
SELECT id, total
FROM orders
ORDER BY total DESC, id
LIMIT 10 OFFSET 20; -- rows 21 to 30
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#order-limit-and-page)

### Handling NULL

```sql
-- "= NULL" never matches anything
SELECT name FROM customers
WHERE phone IS NULL;

SELECT COALESCE(phone, 'none')
FROM customers;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#handling-null)

## Changing rows

### INSERT

```sql
INSERT INTO customers (email, name)
VALUES ('ada@example.com', 'Ada'),
       ('alan@example.com', 'Alan');
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#insert)

### UPDATE and DELETE

```sql
UPDATE customers
SET name = 'Ada L.'
WHERE id = 1;

DELETE FROM customers
WHERE id = 2;
-- No WHERE: every row changes
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#update-and-delete)

### Insert or update

```sql
-- MySQL 8.0.19 and later
INSERT INTO stock (sku, qty)
VALUES ('A1', 5) AS new
ON DUPLICATE KEY UPDATE
  qty = qty + new.qty;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#insert-or-update)

## Joins

### The four you need

```sql
SELECT o.id, c.name
FROM orders o
JOIN customers c
  ON c.id = o.customer_id;
-- JOIN: only rows that match
-- LEFT JOIN: every order, name
--   is NULL when nothing matches
-- RIGHT JOIN: the same, reversed
-- CROSS JOIN: every pairing
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#the-four-you-need)

### Rows with no match

```sql
-- Customers who have never ordered
SELECT c.name
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
WHERE o.id IS NULL;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#rows-with-no-match)

## Grouping and windows

### GROUP BY and HAVING

```sql
SELECT customer_id,
       COUNT(*) AS orders,
       SUM(total) AS spent
FROM orders
GROUP BY customer_id
HAVING spent > 100;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#group-by-and-having)

### Window functions

```sql
-- Rank each customer's orders
SELECT customer_id, total,
  RANK() OVER (
    PARTITION BY customer_id
    ORDER BY total DESC
  ) AS rnk
FROM orders;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#window-functions)

## Indexes and speed

### Create an index

```sql
CREATE INDEX idx_customer_date
  ON orders (customer_id, created_at);

-- Check the index is used:
EXPLAIN SELECT * FROM orders
WHERE customer_id = 7;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#create-an-index)

## Transactions and safety

### Commit or roll back

```sql
START TRANSACTION;
UPDATE accounts
  SET balance = balance - 50
  WHERE id = 1;
UPDATE accounts
  SET balance = balance + 50
  WHERE id = 2;
COMMIT; -- or ROLLBACK;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#commit-or-roll-back)

### Placeholders, not string building

```sql
-- Never paste user input into SQL.
-- Send it separately as a value:
PREPARE find FROM
  'SELECT * FROM customers WHERE id = ?';
SET @id = 7;
EXECUTE find USING @id;
DEALLOCATE PREPARE find;
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#placeholders-not-string-building)

## Watch out

### Common mistakes

```sql
-- A function on a column skips its index:
--   WHERE YEAR(created_at) = 2026
-- Compare a range instead:
SELECT id FROM orders
WHERE created_at >= '2026-01-01'
  AND created_at < '2027-01-01';
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/mysql/#common-mistakes)

<!-- generated:footer -->
---

## More cheat sheets

- [JavaScript cheat sheet](../../languages/javascript/): Variables, strings, arrays, objects, functions, classes and async code.
- [Python cheat sheet](../../languages/python/): Strings, slicing, f-strings, functions, comprehensions and dictionaries.
- [React cheat sheet](../../frameworks-and-runtimes/react/): Components, JSX, state, effects, refs, context, custom Hooks and form actions.
- [Every cheat sheet on ReadMe Daily](https://readmedaily.com/cheatsheets/), with all their cards

[← All cheat sheets](../../../README.md#cheat-sheets)
<!-- /generated:footer -->
