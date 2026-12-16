# Crash plan: 3 days to the Blend360 test (exam on Wednesday, December 16)

[Español](plan-de-choque.md) · **English**

> **The email with the exact tests has arrived.** Follow the **[Express guide: tomorrow's 6 tests](examen-manana.en.md)**.
>
> **The situation:** you start from zero on **Sunday the 13th** and the test is on **Wednesday, December 16**. You have **3 days**. You will not cover everything, and you do not need to: this plan goes **only for what earns the most points per hour** (the 80/20 rule). Do the tasks **in order**. The checkboxes are saved in your browser.
>
> **If you are short on time one day**, do only the tasks marked **★** (about 4 hours a day). That alone covers the essentials.

---

## What each part is worth

| Part | Length | What is in it | Where the points are |
|---|---|---|---|
| **Abstract reasoning** | 30 min | Figure series, 3×3 matrices, dominoes, cubes | Knowing the 8 rules that keep coming back (FORMA-CPR) and spending no more than 60 s per figure |
| **Technical test** (in Spanish) | 90 min | SQL · Python · AWS and data · algorithms · databases · problem solving | **SQL weighs the most** (candidates report ~5 queries, ~12 min each). Then Python with lists and dictionaries, and the multiple-choice theory questions |

## What TestGorilla is like (and what changes)

The test is taken on **[TestGorilla](https://www.testgorilla.com/)**. This is what its help center and test pages say:

| TestGorilla rule | What you do |
|---|---|
| You **cannot go back** to a previous question. If you skip one, it is lost (it counts as wrong). | **Always answer** your best option before moving on. Forget "flag it and come back at the end". |
| The assessment is made of **several short tests** (most are **10 min**; coding tests are 10 to 30 min), each with its own **timer**, which cannot be paused. | Watch the timer of **each** test, not the total. |
| You can **take breaks between tests** when the platform offers it, never inside a test. | Between tests: water, breathe for 1 minute, keep going. |
| Many tests start with **practice questions that do not count**. | Use them to learn the buttons and the editor without stress. |
| **Camera:** it takes periodic snapshots. If you leave the tab or move the mouse outside the page, the question is hidden and **the timer keeps running**. | **Do not open another tab** (no search engine, no notes): it is recorded and you lose time. Close everything else before you start. |
| TestGorilla's **abstract reasoning** test has **50 figures in 10 minutes** (~12 s each) and is scored **against other candidates**: getting 25 of 50 right can put you above 85 % of candidates. | Speed: use the **15-second elimination** (isolate one element, eliminate options). Do not panic if you do not finish: almost nobody does. Blend360 may combine it with other cognitive tests to add up to 30 min. |
| TestGorilla's **SQL coding** tests use **SQLite** (the same engine as the simulator's lab). They are graded with **hidden test cases** that include edge cases. | Practice in the lab with confidence: the syntax is the same. Check NULL, ties and "including zero". Use **exactly** the columns, names and order the question asks for: TestGorilla's checker is not as flexible as the simulator's. |
| In the **Python coding** tests you see **some** test cases; when you submit, it is graded on **other, hidden** ones (exceptions and edge cases). | Passing the visible cases is not enough: test an empty list, one element, negatives and ties yourself before submitting. |

> **Ask the recruiter** (if you still can): which TestGorilla tests the assessment includes, whether **scratch paper** or a calculator is allowed, and whether the order is fixed: *"¿Me podrían decir qué pruebas de TestGorilla incluye la evaluación y si se permite usar papel de borrador?"* (in Spanish: which TestGorilla tests the assessment includes and whether scratch paper is allowed)

## What you will NOT study (and that is fine)

So you do not waste time or worry, **skip this**:

- All the **AWS AI Practitioner (AIF-C01)** material: it is a different exam.
- The **English** module: the technical test is in Spanish.
- The 15-day plan and the 8-week plan.
- The long statistics notebooks, pandas in depth, and classes (OOP).
- The advanced graph problems (`count_islands`, `shortest_path`) and dynamic programming.
- The "go deeper" sections of each topic.

---

## Before you start (today, 15 minutes)

- [ ] ★ Find the **invitation email** and write down: the **exact time** (watch the time zone), the **TestGorilla tests** it includes (the email sometimes lists them), whether there is a **camera** and whether you may use **paper**.
- [ ] If you do not know which SQL engine the test uses, or whether it is multiple choice or coding, ask the recruiter. The suggested questions are in [What Blend360 assesses](que-evalua-blend360.en.md).
- [ ] Open the [Simulator and code lab](../simulator/README.en.md) and on the home screen choose **questions in Spanish**: the technical test is in Spanish.
- [ ] **Rule for all your mocks:** like on TestGorilla, **do not use the "Previous" button or go back to flagged questions**. Train the way you will play.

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
| Evening | Reading questions without falling into traps | 30 min |

- [ ] ★ **Reasoning (45 min):** in the [reasoning README](../01-razonamiento-abstracto/README.en.md), read parts **2** (question types), **3** (the **FORMA-CPR** checklist, rotations, matrices, dominoes and cubes) and **4** (30-minute strategy and 15-second elimination). Then do 10 figures in the simulator's **Practice by topic**, with no timer.
- [ ] ★ **SQL basics (15 min):** read the [SQL cheat sheet](../cheatsheets/sql.en.md). Above all, learn the **order of execution**: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.
- [ ] ★ **SQL 1–10 (1 h 45 min):** in the simulator's **SQL lab**, solve exercises **1 to 10** (filters, NULL, `LIKE`, `DISTINCT`, `GROUP BY`, `HAVING`). Write the query yourself, run it and compare. If it does not work after 10 minutes, look at the solution, understand it and **write it again without looking**.
- [ ] ★ **SQL 11–16, JOIN (1 h 30 min):** `INNER JOIN`, customers without orders (`LEFT JOIN … WHERE b.id IS NULL`), self join and number 16 (spend per customer, including zero). **Numbers 12 and 16 come up a lot in tests.**
- [ ] ★ **Reasoning mock (45 min):** in the simulator, the **Abstract reasoning** mock (30 questions · 30 min) with the timer. Then review **only the ones you got wrong** and find which FORMA-CPR rule you missed.
- [ ] **SQL 17–24 (1 h 30 min):** greater than the average, correlated subquery, second highest salary, CTEs, `CASE WHEN` and conditional aggregation.
- [ ] ★ **Questions and terms (30 min):** read the last two tables of the **cheat sheet** (at the end of this page): the words that change the answer (NO, EXCEPTO, al menos, más de, cada, ambos, incluido el cero…) and the technical terms in Spanish (for example, *exactitud* vs. *precisión*).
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
- [ ] **Reasoning (45 min):** another **Abstract reasoning** mock (you get new questions) + review your mistakes. This time **go fast** (~20 s per figure) and never go back, like on TestGorilla. Goal: beat yesterday's score.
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
- [ ] ★ **Dress rehearsal (2 h):** in the simulator, the **Full assessment**: reasoning (30 min) → technical multiple choice (50 min) → SQL queries (40 min), back to back. Phone away, questions in Spanish and scratch paper, like the real day.
- [ ] ★ **Review (45 min):** for each mistake, write **one short rule** ("`LEFT JOIN` + filter in the `WHERE` = `INNER`"). That list is the only thing you will reread tomorrow.
- [ ] ★ **Logistics (30 min):** laptop charged, charger, internet, camera and microphone tested; ID; water; paper and pencil if allowed; alarm set. Turn off automatic updates.
- [ ] Read the **cheat sheet** below once and **sleep 8 hours**. No studying late at night: sleep is worth more than one extra hour.

---

## Exam day · Wednesday 16

- [ ] Have breakfast. Review **only** your mistake list and the cheat sheet (15 min). Nothing new.
- [ ] Log in **15 minutes early**.
- [ ] On scratch paper write: the alphabet with numbers **A1 B2 C3 … Z26**, the SQL order `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` and the letters **FORMA-CPR**.
- [ ] **Reasoning:** look at the options first (they tell you what changes), isolate one element and eliminate. If you do not see the rule within a few seconds → **answer your best option and move on**: there is no going back. If it is the 50-figures-in-10-minutes test, go fast: you do not need to finish it to do well.
- [ ] **Technical:** each test has its own timer. In the coding tests, first make **the visible cases** pass, then check the edge cases (NULL, ties, empty list) and submit **before** time runs out. Use the exact columns and names the question asks for.
- [ ] **Questions:** read the **last sentence** first (what they ask for). Look for NO, EXCEPTO, al menos, más de, cada, ambos, incluido el cero.
- [ ] **Never leave a question blank:** on TestGorilla, skipping counts as wrong.
- [ ] **Do not leave the tab** or open a search engine: the question is hidden and the timer keeps running.
- [ ] If a question blocks you, breathe, pick your best option and move on: **one question does not decide the result**.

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

### Question words that change the answer (Spanish)

| If the question says… | It means |
|---|---|
| **NO / EXCEPTO / es falsa** (NOT / EXCEPT / is false) | They want the **wrong** option |
| **el menor / el mayor** (the least / the greatest) | Minimum / maximum: `MIN`, `MAX` or `ORDER BY … LIMIT 1` |
| **al menos / como máximo** (at least / at most) | ≥ / ≤ |
| **más de / menos de** (more than / fewer than) | > / < (does not include the number) |
| **cada / por** (each / per: sales per month) | `GROUP BY` |
| **ambos / los dos** (both: bought A and B) | `HAVING COUNT(DISTINCT …) = 2` |
| **únicos / distintos** (unique / distinct) | `DISTINCT` |
| **incluido el cero / aunque no tenga** (including zero / even without) | `LEFT JOIN` + `COALESCE(…, 0)` |
| **en caso de empate** (in case of ties) | Check how to break ties (`RANK` vs. `ROW_NUMBER`) |
| **de mayor a menor** (largest to smallest) | `ORDER BY … DESC` |

### Technical terms that may appear in Spanish

Code stays in English (`SELECT`, `JOIN`, `def`, `return`), but questions and options may translate the concepts:

| In Spanish | Same as |
|---|---|
| Llave (clave) primaria / foránea | Primary key / foreign key |
| Almacén de datos · lago de datos | Data warehouse · data lake |
| Sin servidor | Serverless (Athena, Lambda, Glue) |
| Transmisión en tiempo real | Streaming (Kinesis) |
| Funciones de ventana · subconsulta · expresión de tabla común | Window functions · subquery · CTE |
| Pila · cola | Stack (LIFO) · queue (FIFO) |
| Complejidad temporal | Time complexity (Big O) |
| Sobreajuste · subajuste | Overfitting · underfitting |
| **Exactitud** | **Accuracy** (correct / total) |
| **Precisión** | **Precision** = TP / (TP + FP). Careful: *accuracy* is sometimes translated as "precisión"; if it says "overall percentage of correct answers", it is *accuracy* |
| Sensibilidad · exhaustividad | Recall = TP / (TP + FN) |
| Validación cruzada · conjunto de entrenamiento / prueba | Cross-validation · train / test set |

**You've got this!**
