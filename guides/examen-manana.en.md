# Express guide: tomorrow's 6 tests

[Español](examen-manana.md) · **English**

> **This is the page to follow today.** Blend's email says exactly which tests you will take. Here, test by test, is **what to expect, what to review and what to practice**, plus a schedule for today. If you have time left, the [crash plan](plan-de-choque.en.md) has more detail.

---

## The tests, according to the email

| # | Test | Time | What it is in practice | Priority today |
|---|---|---|---|---|
| 1 | **Abstract reasoning** | 30 min | Figures, series and matrices. The email has a link to **practice first** | High |
| 2a | **Coding: entry-level algorithms** | 15 min | Write **one function** that solves a simple problem (count, reverse, sum digits, primes…) | High |
| 2b | **SQLite (coding): basic database operations** | 20 min | Write real SQL: **query** (`SELECT`) and **change** data (`INSERT`, `UPDATE`, `DELETE`, `CREATE TABLE`) | **Very high** |
| 2c | **Coding: data structures, arrays** | **35 min** | Traverse and transform **lists**: the longest test of all | **Very high** |
| 2d | **AWS** | 10 min | Multiple choice on **basic** cloud services and concepts | Medium |
| 2e | **Problem solving** | 9 min | Multiple choice: analyze situations, find causes and choose solutions | Medium |

**What you no longer need to study:** statistics and ML, database theory (normalization, ACID), advanced window functions, pandas and English. **They are not in the email.**

---

## Schedule for today

| Block | What you do | Time |
|---|---|---|
| 1 | **Step 1 of the email:** fill in the registration form | 10 min |
| 2 | **Reasoning:** read the [FORMA-CPR checklist](../01-razonamiento-abstracto/README.en.md) (parts 3 and 4) and do the email's **"Practica primero"** | 45 min |
| 3 | **SQLite:** the cheat sheet below + the 7 practice exercises + lab exercises 1–16 | 2 h |
| 4 | **Arrays:** the cheat sheet below + the array exercises in the Python lab | 2 h |
| 5 | **Basic algorithms:** the short exercises in the Python lab | 45 min |
| 6 | **AWS + problem solving:** read both cheat sheets | 45 min |
| 7 | One 30-minute **Abstract reasoning** mock in the [simulator](../simulator/README.en.md) | 30 min |
| 8 | Get the computer, camera and internet ready, and **sleep 8 hours** | — |

If you run short on time, cut blocks 5 and 6, **never** 3 or 4: SQLite and arrays add up to **55 minutes** of testing and are code graded with test cases.

---

## TestGorilla rules (quick review)

- You **cannot go back** to a previous question, and a skipped question counts as wrong. Always answer something before moving on.
- **Each test has its own timer**, which cannot be paused. **You can rest between tests**: use those minutes to breathe and drink water.
- **Do not leave the tab** or open anything else: the question is hidden, the timer keeps running and it is recorded. The camera takes snapshots.
- In the coding tests you see **some** test cases, but you are graded on **other, hidden** ones (edge cases). Passing the visible ones is not enough.
- Many tests start with **practice questions that do not count**: use them to learn the editor.
- When you are done, **reply to Manuela's email** confirming you completed the steps (the email asks for this).

---

## Test 1 · Abstract reasoning (30 min)

- Use the **FORMA-CPR checklist** in this order: **F**orm (shape) · **O**rientation (rotates or mirrors) · fill (**R**elleno) · **M**ovement · **A**mount · **C**ombination (sum or XOR of figures) · **P**roportion (size) · **R**epetition (cycle).
- There are almost always **2 or 3 rules at once**, each on a different element: analyze each element separately.
- **Look at the options first:** what changes between them tells you which rule to look for. Isolate one detail (an arrow, a dot) and **eliminate** the options that break it.
- 3×3 matrices: check rows, then columns. Dominoes: each half goes from 0 to 6 and is circular (after 6 comes 0).
- Keep the pace: if you do not see the rule in ~40 seconds, **pick your best option and move on** (there is no going back).
- **Do the email's "Practica primero" today:** it is the best practice possible, because it is the same platform.

---

## Test 2a · Entry-level algorithms (15 min)

**What it is like:** you get a problem statement and a template with a function. You complete it and it is tested with visible and hidden cases. If you can choose the language, choose **Python**.

**Golden rules:**

1. **Do not change the name or the parameters** of the template's function.
2. **Return** with `return`; do not use `print` or `input()` unless the statement asks for it.
3. Before submitting, think about: **empty list or text**, **a single element**, **zero and negatives**, **uppercase and spaces**.

**Patterns that solve almost everything:**

```python
# Accumulator: add, count or build
def sum_digits(n):
    total = 0
    for d in str(abs(n)):
        total += int(d)
    return total

# Count with a dictionary
def char_count(s):
    counts = {}
    for c in s:
        counts[c] = counts.get(c, 0) + 1
    return counts

# Maximum without max()
def biggest(nums):
    best = nums[0]
    for x in nums[1:]:
        if x > best:
            best = x
    return best

# Palindrome ignoring case and spaces
def is_palindrome(s):
    clean = "".join(c.lower() for c in s if c.isalnum())
    return clean == clean[::-1]

# Prime
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

# Fibonacci without recursion
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

**Practice in the Python lab** of the [simulator](../simulator/README.en.md): `is_even`, `reverse_string`, `is_palindrome`, `count_vowels`, `fizzbuzz`, `sum_digits`, `max_without_builtin`, `is_prime`, `factorial`, `fibonacci`, `are_anagrams`, `word_frequency`, `valid_parentheses`. Goal: **each one in under 7 minutes**.

---

## Test 2b · SQLite: basic operations (20 min)

**What it is like:** a small database and a statement that asks you to **change the database and/or write a query**. It is graded with test cases, including edge cases. It is **SQLite**, the same engine as the simulator's lab.

### Querying

```sql
SELECT col1, COUNT(*) AS total          -- 5. which columns
FROM table_a a                          -- 1. from where
JOIN table_b b ON b.a_id = a.id         --    (LEFT JOIN if rows without a match must also appear)
WHERE a.status = 'active'               -- 2. filters ROWS
GROUP BY col1                           -- 3. groups
HAVING COUNT(*) > 1                     -- 4. filters GROUPS
ORDER BY total DESC                     -- 6. sorts
LIMIT 5;                                -- 7. how many rows
```

### Changing data (what people forget most)

| I need to… | SQLite |
|---|---|
| Create a table | `CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price REAL CHECK (price > 0), email TEXT UNIQUE);` |
| Insert a row | `INSERT INTO t (name, price) VALUES ('A', 10.5);` (if you omit `id`, SQLite assigns it) |
| Insert several | `INSERT INTO t (name, price) VALUES ('A', 1), ('B', 2);` |
| Insert from a query | `INSERT INTO t2 (a, b) SELECT x, y FROM t1 WHERE …;` |
| Update | `UPDATE t SET price = price * 1.1 WHERE category = 'X';` |
| Delete | `DELETE FROM t WHERE status = 'cancelled';` |
| Add a column | `ALTER TABLE t ADD COLUMN active INTEGER DEFAULT 1;` |
| Drop a table | `DROP TABLE IF EXISTS t;` |
| Insert, or update if it already exists | `INSERT INTO t (id, v) VALUES (1, 5) ON CONFLICT(id) DO UPDATE SET v = excluded.v;` |
| Create a view | `CREATE VIEW v AS SELECT …;` |

> **Danger:** an `UPDATE` or `DELETE` **without `WHERE`** changes or deletes **every** row. Write the `WHERE` first and test it with a `SELECT`.

### SQLite details

- Text in **single quotes**: `'Bogotá'`. Concatenate: `first_name || ' ' || last_name`.
- Nulls: `IS NULL`, `IS NOT NULL`, `COALESCE(x, 0)` or `IFNULL(x, 0)`.
- Dates are stored as text `'2026-12-17'`. Year: `strftime('%Y', d)`; month: `strftime('%Y-%m', d)`; today: `date('now')`.
- Division: `5 / 2` gives `2` (integer). Use `5 * 1.0 / 2` or `CAST(5 AS REAL) / 2`. Round: `ROUND(x, 2)`.
- There is no boolean type: true = `1`, false = `0`.
- `LIKE` ignores case for ASCII letters: `LIKE 'a%'` also finds `'Ana'`.
- Foreign keys are **not enforced** unless `PRAGMA foreign_keys = ON;` is set. If you delete orders, delete their items first.

### 7 practice exercises (store database)

Do them in the simulator's **SQL lab** ([simulator](../simulator/README.en.md)), in the **free editor**. When you finish, press **"Reset database"** to get the original data back. Check each change with a `SELECT`.

1. Add the product `'USB Hub'`, category `'Electronics'`, price `25.0`, without writing the `product_id`.
2. Raise the salary of the employees in the `'Data'` department by 10 %.
3. Set `'Unknown'` as the city of customers with no city (`city` is null).
4. Delete the cancelled orders (`status = 'cancelled'`) **and** their rows in `order_items`.
5. Add the column `discontinued` (integer, default 0) to `products` and set it to 1 for products that have **never** been sold.
6. Create the table `customer_totals (customer_id INTEGER PRIMARY KEY, total REAL NOT NULL)` and fill it with what each customer spent (`quantity * unit_price`).
7. Insert customer 1 with total 0 into `customer_totals`, but if it already exists, **update** its total.

<details>
<summary>See the solutions (tested in SQLite)</summary>

```sql
-- 1
INSERT INTO products (name, category, price) VALUES ('USB Hub', 'Electronics', 25.0);

-- 2
UPDATE employees SET salary = salary * 1.10 WHERE department = 'Data';

-- 3
UPDATE customers SET city = 'Unknown' WHERE city IS NULL;

-- 4 (children first, then parents)
DELETE FROM order_items
WHERE order_id IN (SELECT order_id FROM orders WHERE status = 'cancelled');
DELETE FROM orders WHERE status = 'cancelled';

-- 5
ALTER TABLE products ADD COLUMN discontinued INTEGER DEFAULT 0;
UPDATE products SET discontinued = 1
WHERE product_id NOT IN (SELECT product_id FROM order_items);

-- 6
CREATE TABLE customer_totals (
  customer_id INTEGER PRIMARY KEY,
  total REAL NOT NULL
);
INSERT INTO customer_totals (customer_id, total)
SELECT o.customer_id, SUM(oi.quantity * oi.unit_price)
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
GROUP BY o.customer_id;

-- 7
INSERT INTO customer_totals (customer_id, total) VALUES (1, 0)
ON CONFLICT(customer_id) DO UPDATE SET total = excluded.total;
```

</details>

Then, in the same lab, do **exercises 1 to 16** (filters, `GROUP BY`, `HAVING`, `JOIN`, customers without orders).

---

## Test 2c · Data structures: arrays (35 min)

**What it is like:** one or two problems where you get a **list** and must traverse and transform it. It is the longest test: take 3 minutes to understand the statement and work through an example by hand before you write code.

### Python list toolbox

| I need to… | Code |
|---|---|
| Loop with the index | `for i, x in enumerate(nums):` |
| Loop over two lists at once | `for a, b in zip(xs, ys):` |
| Transform or filter | `[x * 2 for x in nums if x > 0]` |
| Sum, minimum, maximum, length | `sum(nums)`, `min(nums)`, `max(nums)`, `len(nums)` |
| Sort without changing the list | `sorted(nums)` · reversed: `sorted(nums, reverse=True)` |
| Sort by a key | `sorted(people, key=lambda p: p[1])` |
| Reverse | `nums[::-1]` |
| First k / last k | `nums[:k]` / `nums[-k:]` |
| Rotate k to the right | `k %= len(nums)` then `nums[-k:] + nums[:-k]` |
| Remove duplicates keeping the order | `list(dict.fromkeys(nums))` |
| Have I seen it? (fast) | `seen = set()` · `if x in seen:` · `seen.add(x)` |
| Count | `from collections import Counter` · `Counter(nums).most_common(1)` |
| Flatten a list of lists | `[x for row in matrix for x in row]` |
| Transpose a matrix | `[list(col) for col in zip(*matrix)]` |
| Running sums | `acc = 0` · `for x in nums: acc += x; out.append(acc)` |

### Classic patterns

```python
# Two pointers: is there a pair that adds up to target in a SORTED list?
def has_pair(nums, target):
    i, j = 0, len(nums) - 1
    while i < j:
        s = nums[i] + nums[j]
        if s == target:
            return True
        if s < target:
            i += 1
        else:
            j -= 1
    return False

# Dictionary: indexes of the pair that adds up to target (unsorted list)
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []

# Sliding window: largest sum of k consecutive elements
def max_window(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]
        best = max(best, window)
    return best

# Move the zeros to the end keeping the order
def move_zeros(nums):
    no_zeros = [x for x in nums if x != 0]
    return no_zeros + [0] * (len(nums) - len(no_zeros))
```

**Traps:** `b = a` does **not copy** the list (use `a.copy()`). `.sort()` returns `None`. Do not change a list while you loop over it with `for`. `range(n)` goes from 0 to n − 1. If the statement says **"in place"**, change `nums` itself and do not create another list.

**Practice in the Python lab:** `remove_duplicates`, `second_largest`, `flatten`, `transpose`, `top_n`, `two_sum`, `missing_number`, `move_zeros`, `rotate_right`, `max_profit`, `merge_sorted`, `max_subarray_sum`. Goal: **each one in under 12 minutes**.

---

## Test 2d · AWS (10 min)

Multiple choice on the **basics**. What gets asked most:

| Topic | What you need to know |
|---|---|
| **Cloud** | You pay for what you use, without buying servers. IaaS (EC2) · PaaS (Elastic Beanstalk) · SaaS (a ready-made application) |
| **Global infrastructure** | **Region** = a geographic area with 2 or more **Availability Zones** (AZs, separate data centers). Several AZs = **high availability**. **Edge locations** = caches close to users (CloudFront) |
| **Compute** | **EC2** = virtual machines · **Lambda** = serverless code, you pay per execution · **Auto Scaling** = adds or removes instances with the load · **ELB** = spreads traffic across instances · **ECS/EKS** = containers |
| **Storage** | **S3** = objects (files) in *buckets*, 11 nines of durability; classes: Standard → Standard-IA (infrequent access) → **Glacier** (cheap archive) · **EBS** = an EC2's disk · **EFS** = shared disk |
| **Databases** | **RDS** = managed relational (MySQL, PostgreSQL…) · **Aurora** = AWS's faster relational database · **DynamoDB** = serverless NoSQL key-value · **Redshift** = data warehouse (analytics) · **ElastiCache** = in-memory cache |
| **Networking** | **VPC** = your private network in AWS · public subnet (internet access) and private subnet · **Security group** = instance firewall (stateful) · **NACL** = subnet firewall (stateless) · **Route 53** = DNS · **CloudFront** = CDN |
| **Security** | **IAM**: users, groups, **roles** (temporary permissions for services) and **policies** (JSON). **Least privilege** and **MFA** on the root account. **KMS** = encryption keys |
| **Monitoring** | **CloudWatch** = metrics, logs and alarms · **CloudTrail** = who did what (API call auditing) · **CloudFormation** = infrastructure as code |
| **Data** | **Glue** = ETL · **Athena** = SQL on files in S3 · **Kinesis** = real-time data · **QuickSight** = dashboards · **EMR** = Spark/Hadoop |
| **Shared responsibility** | AWS secures **the** cloud (hardware, data centers). You secure what you put **in** the cloud (data, users, configuration, OS patches on your EC2 instances) |
| **Pricing** | **On-Demand** (no commitment) · **Reserved / Savings Plans** (1–3 year commitment, cheaper) · **Spot** (up to 90 % cheaper, AWS can interrupt it) · **Free Tier** · Pricing Calculator / Cost Explorer / Budgets |
| **Well-Architected** | 6 pillars: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability |

More detail: [AWS cheat sheet](../cheatsheets/aws-y-bases-de-datos.en.md) and [30 AWS questions](../06-aws/preguntas.en.md) (do them if you have time left).

---

## Test 2e · Problem solving (9 min)

Multiple choice with short situations: interpret information, find the cause of a problem and choose the best solution. With 9 minutes, **pace matters**.

- **Read the question first** (the last sentence), then the data: that way you know what to look for.
- **Separate facts from assumptions:** choose the answer supported by **the data in the statement**, not by what you believe.
- **Root cause:** look for what changed right before the problem appeared. A correlation does not prove the cause.
- **Best solution:** the one that attacks the cause (not the symptom), with less risk and cost, and that can be measured.
- **Numbers:** percentage = part / total × 100 · % change = (new − old) / old × 100 · average = sum / count · rule of three. Do the math on paper if allowed.
- **Tables and charts:** look at the titles, units and totals first.
- **Logic:** "if A then B" does **not** mean "if B then A". "All X are Y" does not mean all Y are X.
- If a question gets complicated, **pick the most reasonable answer and move on**: there is no going back.

---

## Tomorrow

- [ ] Have breakfast. Review only the cheat sheets on this page (20 min).
- [ ] Laptop charged, stable internet, camera tested, everything else closed. Paper and pencil at hand in case they are allowed.
- [ ] Take the tests in a quiet place. Between tests: water and a minute to breathe.
- [ ] In the code: first make it **work** with the visible cases, then the edge cases, and **submit before** time runs out.
- [ ] When you are done, **reply to the email** confirming you completed the steps.

**You've got this!**
