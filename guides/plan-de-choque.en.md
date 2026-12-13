# Crash plan: 3 days to the Blend360 test (exam on Wednesday, December 16)

[Español](plan-de-choque.md) · **English**

> **The situation:** you start from zero on **Sunday the 13th** and the test is on **Wednesday, December 16**. You have **3 days**. You will not cover everything, and you do not need to: this plan goes **only for what earns the most points per hour** (the 80/20 rule). Do the tasks **in order**. The checkboxes are saved in your browser.
>
> **If you are short on time one day**, do only the tasks marked **★** (about 4 hours a day). That alone covers the essentials.

---

## What each part is worth

| Part | Length | What is in it | Where the points are |
|---|---|---|---|
| **Abstract reasoning** | 30 min | Figure series, 3×3 matrices, dominoes, cubes | Knowing the 8 rules that keep coming back (FORMA-CPR) and spending no more than 60 s per figure |
| **Technical test** (in English) | 90 min | SQL · Python · AWS and data · algorithms · databases · problem solving | **SQL weighs the most** (candidates report ~5 queries, ~12 min each). Then Python with lists and dictionaries, and the multiple-choice theory questions |

## What you will NOT study (and that is fine)

So you do not waste time or worry, **skip this**:

- All the **AWS AI Practitioner (AIF-C01)** material: it is a different exam.
- The 15-day plan and the 8-week plan.
- The long statistics notebooks, pandas in depth, and classes (OOP).
- The advanced graph problems (`count_islands`, `shortest_path`) and dynamic programming.
- The "go deeper" sections of each topic.

---

## Before you start (today, 15 minutes)

- [ ] ★ Find the **invitation email** and write down: the **exact time** (watch the time zone), the **platform** (Coderbyte, HackerRank…), whether there is a **camera** and whether you may use **paper**.
- [ ] If you do not know which SQL engine the test uses, or whether it is multiple choice or coding, ask the recruiter. There is a ready-made message in English in [What Blend360 assesses](que-evalua-blend360.en.md).
- [ ] Open the [Simulator and code lab](../simulator/README.en.md) and on the home screen choose **questions in English**: the real exam is in English, so get used to it.

---

## Day 1 · Sunday 13: SQL from scratch + reasoning

**Goal for the day:** write queries with `WHERE`, `GROUP BY`, `HAVING` and `JOIN` on your own, without looking.

| Block | Task | Time |
|---|---|---|
| Morning | Reasoning: learn the rules | 45 min |
| Morning | Basic SQL and aggregations | 2 h |
| Afternoon | SQL with JOIN | 1 h 30 min |
| Afternoon | First reasoning mock | 45 min |
| Afternoon | SQL: subqueries, CTEs and CASE | 1 h 30 min |
| Evening | English for reading questions | 30 min |

- [ ] ★ **Reasoning (45 min):** in the [reasoning README](../01-razonamiento-abstracto/README.en.md), read parts **2** (question types), **3** (the **FORMA-CPR** checklist, rotations, matrices, dominoes and cubes) and **4** (30-minute strategy and 15-second elimination). Then do 10 figures in the simulator's **Practice by topic**, with no timer.
- [ ] ★ **SQL basics (15 min):** read the [SQL cheat sheet](../cheatsheets/sql.en.md). Above all, learn the **order of execution**: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.
- [ ] ★ **SQL 1–10 (1 h 45 min):** in the simulator's **SQL lab**, solve exercises **1 to 10** (filters, NULL, `LIKE`, `DISTINCT`, `GROUP BY`, `HAVING`). Write the query yourself, run it and compare. If it does not work after 10 minutes, look at the solution, understand it and **write it again without looking**.
- [ ] ★ **SQL 11–16, JOIN (1 h 30 min):** `INNER JOIN`, customers without orders (`LEFT JOIN … WHERE b.id IS NULL`), self join and number 16 (spend per customer, including zero). **Numbers 12 and 16 come up a lot in tests.**
- [ ] ★ **Reasoning mock (45 min):** in the simulator, the **Abstract reasoning** mock (30 questions · 30 min) with the timer. Then review **only the ones you got wrong** and find which FORMA-CPR rule you missed.
- [ ] **SQL 17–24 (1 h 30 min):** greater than the average, correlated subquery, second highest salary, CTEs, `CASE WHEN` and conditional aggregation.
- [ ] ★ **English (30 min):** read [How to read questions](../english/como-leer-preguntas.en.md), parts **1** and **2**. Memorize: **NOT, EXCEPT, LEAST, at least, at most, each/per, both… and, distinct, return, output, ties**.
- [ ] Before bed, say out loud (Spanish is fine) what each SQL clause does. Sleep 7–8 hours: memory is consolidated while you sleep.

---

## Day 2 · Monday 14: advanced SQL + Python + algorithms

**Goal for the day:** master window functions (the "hard" part candidates report) and solve Python problems with lists and dictionaries.

| Block | Task | Time |
|---|---|---|
| Morning | SQL: window functions | 2 h 30 min |
| Morning | Python: the essentials | 45 min |
| Afternoon | Python: exercises in the lab | 2 h |
| Afternoon | Algorithms and Big O | 1 h |
| Evening | Second reasoning mock | 45 min |

- [ ] ★ **SQL 25–32 (2 h):** `ROW_NUMBER`, `RANK` and `DENSE_RANK` (ties 1, 2, 3 · 1, 1, 3 · 1, 1, 2), highest paid per department, running total, month-over-month growth (`LAG`), share of total, top 2 per category. **The key pattern:** compute the window in a CTE and filter outside it.
- [ ] **SQL 33–35 (30 min):** duplicates, buyers of two categories (`HAVING COUNT(DISTINCT …) = 2`), conversion.
- [ ] ★ **Python essentials (45 min):** read the [Python cheat sheet](../cheatsheets/python.en.md) and, in the [Python README](../03-python/README.en.md), parts **3** (lists, sets, dictionaries), **7** (time-saving tools) and **10** (mutability, trap #1).
- [ ] ★ **Python in the lab (2 h):** in the simulator's **Python lab**, in this order: `reverse_string`, `is_palindrome`, `fizzbuzz`, `remove_duplicates`, `word_frequency`, `are_anagrams`, `second_largest`, `count_by`, `average_by`, `top_n`, `two_sum`, `valid_parentheses`, `binary_search`, `max_profit`. At most 10 minutes per exercise; if it does not work, look at the solution and redo it.
- [ ] ★ **Algorithms (1 h):** read the [algorithms cheat sheet](../cheatsheets/algoritmos.en.md) and, in the [algorithms README](../04-algoritmos-y-estructuras/README.en.md), parts **1** (Big O), **2** (data structures) and **7** (tracing pseudocode: common in multiple choice).
- [ ] **Reasoning (45 min):** another **Abstract reasoning** mock (you get new questions) + review your mistakes. Goal: beat yesterday's score.
- [ ] Before bed: rewrite **SQL 26** (highest paid per department) from memory on paper.

---

## Day 3 · Tuesday 15: quick theory + dress rehearsal + rest

**Goal for the day:** cover the multiple-choice theory, do a rehearsal like the real thing and **arrive rested**. Stop studying at **8 p.m.**

| Block | Task | Time |
|---|---|---|
| Morning | AWS and data analytics | 1 h 15 min |
| Morning | Databases | 45 min |
| Morning | Statistics and ML | 45 min |
| Afternoon | **Dress rehearsal, back to back** | 2 h |
| Afternoon | Mistake review | 45 min |
| Evening | Logistics and rest | 30 min |

- [ ] ★ **AWS (1 h 15 min):** read the [AWS and databases cheat sheet](../cheatsheets/aws-y-bases-de-datos.en.md) (the "need → service" table is what gets asked most) and part **4** (quick decision table) of [Data analytics on AWS](../06-aws/analisis-de-datos.en.md). Then answer the [30 AWS questions](../06-aws/preguntas.en.md).
- [ ] ★ **Databases (45 min):** in the same cheat sheet, the databases block: keys, **1NF/2NF/3NF**, **ACID**, indexes, **OLTP vs. OLAP**, star schema, ETL vs. ELT, SQL vs. NoSQL.
- [ ] **Statistics and ML (45 min):** read the [statistics and ML cheat sheet](../cheatsheets/estadistica-ml.en.md) and answer the [statistics and ML questions](../08-estadistica-y-ml/preguntas.en.md). The minimum: mean vs. median, p-value, A/B test, overfitting, precision vs. recall.
- [ ] ★ **Dress rehearsal (2 h):** in the simulator, the **Full assessment**: reasoning (30 min) → technical multiple choice (50 min) → SQL queries (40 min), back to back. Phone away, questions in English and scratch paper, like the real day.
- [ ] ★ **Review (45 min):** for each mistake, write **one short rule** ("`LEFT JOIN` + filter in the `WHERE` = `INNER`"). That list is the only thing you will reread tomorrow.
- [ ] ★ **Logistics (30 min):** laptop charged, charger, internet, camera and microphone tested; ID; water; paper and pencil if allowed; alarm set. Turn off automatic updates.
- [ ] Read the **cheat sheet** below once and **sleep 8 hours**. No studying late at night: sleep is worth more than one extra hour.

---

## Exam day · Wednesday 16

- [ ] Have breakfast. Review **only** your mistake list and the cheat sheet (15 min). Nothing new.
- [ ] Log in **15 minutes early**.
- [ ] On scratch paper write: the alphabet with numbers **A1 B2 C3 … Z26**, the SQL order `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` and the letters **FORMA-CPR**.
- [ ] **Reasoning (30 min):** at most **60 s per figure**. Look at the options first (they tell you what changes), isolate one element and eliminate. If you do not see the rule → **flag it, answer something and move on**. At 15 minutes you should be halfway.
- [ ] **Technical (90 min):** skim all the questions first and **start with the easy ones**. In SQL, at most ~12 min per query: submit **something that works**, then improve it. Check the edge cases: NULL, ties, empty list.
- [ ] **English:** read the **last sentence** first (what they ask for). Look for NOT, EXCEPT, LEAST, at least. Do not translate word by word.
- [ ] Leave nothing blank if wrong answers do not cost points.
- [ ] If a question blocks you, breathe and skip it: **one question does not decide the result**.

---

## Cheat sheet: what you need to remember

### Reasoning

- **FORMA-CPR:** **F**orm (shape) · **O**rientation (rotation, mirror) · fill (**R**elleno) · **M**ovement · **A**mount · **C**ombination (sum, XOR) · **P**roportion (size) · **R**epetition (cycle).
- There are almost always **2 or 3 rules at once**, each on a different element. Analyze each element separately.
- Matrices: check **rows**, then **columns**, then diagonals. "Each row has each figure once" is the most common rule.
- Dominoes: each half goes from 0 to 6 and is **circular** (after 6 comes 0). Analyze the top and bottom halves separately.
- Cubes: two faces separated by **one** face in the unfolded net are **opposite** and are **never** seen together.
- Letter series: turn them into numbers (A = 1 … Z = 26) and look for +1, +2, ×2 or alternation.

### SQL

- `WHERE` filters **rows** (before grouping); `HAVING` filters **groups** (with `COUNT`, `SUM`…).
- `= NULL` never works: use `IS NULL`. `COUNT(*)` counts everything; `COUNT(col)` ignores NULLs.
- Every `SELECT` column that is not inside an aggregate goes in the `GROUP BY`.
- "Without orders", "never sold" → `LEFT JOIN … WHERE b.id IS NULL` (or `NOT EXISTS`).
- `LEFT JOIN` + a filter on the right table in the `WHERE` = `INNER JOIN`. That filter goes in the `ON`.
- "Including zero" → `LEFT JOIN` + `COALESCE(SUM(x), 0)`.
- Integer division: `100.0 * a / b`. Rounding: `ROUND(x, 2)`.
- Ties (9000, 9000, 7000): `ROW_NUMBER` 1, 2, 3 · `RANK` 1, 1, 3 · `DENSE_RANK` 1, 1, 2.
- **Top N per group:** `ROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC)` in a CTE, and outside `WHERE rn <= N`. You cannot filter a window function in the same `WHERE`.
- Running total: `SUM(x) OVER (ORDER BY date)`. Previous row: `LAG(x)`. % of total: `x * 100.0 / SUM(x) OVER ()`.
- "Bought A **and** B" → `GROUP BY customer HAVING COUNT(DISTINCT category) = 2`.
- Duplicates → `GROUP BY cols HAVING COUNT(*) > 1`. `UNION` removes duplicates; `UNION ALL` does not.
- Do not use reserved words as aliases (`or`, `order`, `group`, `select`): use `o`, `ord`, `t1`.

### Python

- Counting → `dict` or `collections.Counter`. Grouping → `defaultdict(list)` or `defaultdict(int)`.
- `.sort()` sorts the list and returns `None`; `sorted()` returns a new list. Sort by value: `sorted(d.items(), key=lambda kv: kv[1], reverse=True)`.
- `b = a` does **not copy** the list: use `a[:]` or `a.copy()`. Never use `[]` as a parameter's default value.
- Reverse: `s[::-1]`. Remove duplicates keeping the order: `list(dict.fromkeys(xs))`.
- Looking something up in a `set` or `dict` is O(1); in a list it is O(n). For "have I seen it?" use a `set`.
- `range(n)` goes from 0 to n − 1. `//` is integer division, `%` the remainder.
- Before submitting, test: empty list, one element, negatives, ties.

### Algorithms and data structures

- Big O from smallest to largest: **O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)**. Two nested loops over n = O(n²).
- Binary search: O(log n) and **only on sorted data**.
- Merge sort: always O(n log n). Quick sort: O(n log n) on average and O(n²) in the worst case. Bubble sort: O(n²).
- **Stack** = LIFO (last in, first out: undo, parentheses). **Queue** = FIFO (BFS).
- Patterns: hash map (two sum), two pointers, sliding window, stack (parentheses).
- Recursion always needs a **base case**.

### Databases

- **PK:** unique and not null. **FK:** points to another table's PK. N:M → junction table.
- **1NF:** atomic values. **2NF:** no partial dependencies. **3NF:** no transitive dependencies.
- **ACID:** Atomicity (all or nothing), Consistency, Isolation, Durability.
- An index speeds up reads and slows down writes.
- **OLTP:** transactions, normalized, row-based. **OLAP:** analysis, star schema (facts + dimensions), columnar.
- Data warehouse (structured, schema-on-write) vs. data lake (everything, schema-on-read).

### AWS and data

- **S3:** object storage / data lake. **Glue:** ETL + catalog (crawler). **Athena:** serverless SQL on S3, billed by data scanned (use Parquet and partitions).
- **Redshift:** data warehouse. **EMR:** Spark/Hadoop. **Kinesis Data Streams:** real time; **Firehose:** delivery with no code. **QuickSight:** dashboards.
- **RDS/Aurora:** relational (OLTP). **DynamoDB:** NoSQL. **Lambda:** serverless code. **EC2:** virtual machines.
- **IAM:** users, groups, **roles** (for services) and policies; the **least privilege** principle.
- **CloudWatch:** metrics and logs. **CloudTrail:** who did what (auditing).
- **Shared responsibility:** AWS secures **the** cloud; you secure what you put **in** the cloud (data, IAM, configuration).
- Pricing: On-Demand · Reserved/Savings Plans (commitment, cheaper) · **Spot** (up to −90 %, can be interrupted).

### Statistics and ML

- Median over mean for data with extreme values (income). Right skew → mean > median.
- **p-value < 0.05** → reject H₀ (the effect is significant). Type I error = false positive; type II = false negative.
- **Overfitting:** good on train, bad on test. Fix: more data, regularization, cross-validation.
- **Precision:** matters when a false positive is expensive. **Recall:** matters when a false negative is expensive (fraud, disease).
- With imbalanced classes, accuracy is misleading: look at precision, recall or F1.
- Correlation is not causation. Supervised = with labels (regression, classification); unsupervised = no labels (clustering).

### Question English

| English | Meaning |
|---|---|
| **NOT / EXCEPT** | They want the **false** option |
| **LEAST / MOST** | The least / the most |
| **at least / at most** | ≥ / ≤ |
| **more than / fewer than** | > / < (does not include the number) |
| **each / per** | For each → `GROUP BY` |
| **both… and** | The two of them → `HAVING COUNT(DISTINCT …) = 2` |
| **distinct / unique** | No repeats → `DISTINCT` |
| **return / output** | What it returns / what it prints |
| **ties** | Equal values |
| **in descending order** | Largest to smallest |

**You've got this!**
