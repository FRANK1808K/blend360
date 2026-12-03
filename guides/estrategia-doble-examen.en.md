# Master strategy: how to win both AWS AIF-C01 and Blend360 before December 18

[Español](estrategia-doble-examen.md) · **English**

> **Goal:** pass your **AWS Certified AI Practitioner (AIF-C01)** retake with a wide safety margin (**780+ / 1000**) before December 18 (ideal window: **December 11–13**) and arrive at **Friday, December 18** in peak form for the **Blend360 All Star** entrance test (30-min abstract reasoning + 90-min technical assessment in English).

---

## 1. Why preparing for both together multiplies your score

Studying for both exams does not double your workload: **around 35 % of the technical syllabus overlaps directly** because Blend360 is an **AWS Premier Tier Services Partner** holding official competencies in **Data & Analytics** and **Generative AI**.

| Shared block | What AWS AIF-C01 asks | What Blend360 All Star asks | Where to review |
|---|---|---|---|
| **AWS cloud & security fundamentals** | Shared responsibility, least-privilege IAM, VPC PrivateLink, KMS, S3, CloudTrail vs. CloudWatch, pricing | What AWS is, IAM, S3, data security, on-demand vs. reserved pricing | [AWS fundamentals](../06-aws/README.en.md) · [AIF-C01 overview](../aws-ai-practitioner/README.en.md) |
| **AWS data analytics ecosystem** | S3 as an AI data lake, Glue/Data Wrangler for data prep, Athena, Aurora/OpenSearch vector stores, QuickSight / Amazon Quick | End-to-end pipeline: S3 → Glue → Athena → Redshift → EMR → Kinesis → QuickSight → Lake Formation | [Data analytics on AWS](../06-aws/analisis-de-datos.en.md) · [30 AWS questions](../06-aws/preguntas.en.md) |
| **Machine learning & metrics** | Supervised/unsupervised/reinforcement learning (RLHF), overfitting/underfitting, confusion matrix, Precision, Recall, F1, AUC-ROC, RMSE/MAE | Choosing business metrics, bias-variance tradeoff, cross-validation, A/B testing, regression and classification | [Statistics and ML](../08-estadistica-y-ml/README.en.md) · [25 ML questions](../08-estadistica-y-ml/preguntas.en.md) |
| **Fast reading in English** | Scenario questions packed with qualifiers (*MOST cost-effective*, *LEAST operational overhead*, *NOT*) | The entire 90-minute technical test is in English under strict time pressure | [How to read questions](../english/como-leer-preguntas.en.md) |

---

## 2. Return-on-hour map (where both exams are won)

### 2.1 AWS Certified AI Practitioner (AIF-C01 · v1.1 guide)

You need **700 / 1000** (aim for **≥ 85 %** in mock exams so exam-day nerves never put you at risk). The highest-leverage points on a retake come from translating GenAI concepts into **selecting the exact AWS service that matches the scenario constraint**:

| Priority | Domain | Weight | What decides the right answer | Key resources |
|---|---|---|---|---|
| **1** | **D3 · Applications of FMs** | **28 %** | Choosing between Prompting, RAG (Knowledge Bases), Fine-tuning and Distillation; Bedrock Agents vs. AgentCore vs. JumpStart vs. pre-trained AWS AI services | [Mock Exam 01](../aws-ai-practitioner/practice-questions/en/mock-exam-01.md) · [Mock Exam 02](../aws-ai-practitioner/practice-questions/en/mock-exam-02.md) |
| **2** | **v1.1 Guide additions** | Cross-domain | Agentic AI, **MCP**, **AgentCore** (Identity, Cedar Policy, Memory, Gateway), **Strands**, **Kiro**, **AWS Transform**, token pricing and *context engineering* | [v1.1 changes (ES)](../aws-ai-practitioner/domains/00-exam-guide-v1.1-changes.md) |
| **3** | **D1 · Fundamentals of AI/ML** | **20 %** | When to use **traditional ML (tabular data + regulatory explainability)** over FMs; Precision vs. Recall; SageMaker AI lifecycle tools | [AIF-C01 overview](../aws-ai-practitioner/README.en.md) |
| **4** | **D5 · Security & governance** | **14 %** | **CloudTrail** (control-plane API calls) vs. **Invocation Logging** (prompts/outputs); **PrivateLink**; **Macie** (PII in S3); **On-Demand vs. Batch (-50 %) vs. Provisioned Throughput**; hallucination grounding | [AIF-C01 simulator](../aws-ai-practitioner/simulator/README.md) |
| **5** | **D4 · Responsible AI** | **14 %** | **Clarify** (bias + SHAP) vs. **Model Monitor** (production drift) vs. **Guardrails** (real-time PII/topic filters/grounding) vs. **Model Cards** vs. **A2I** | [Confusable pairs (ES)](../aws-ai-practitioner/cheatsheets/confusable-pairs.md) |
| **Maintain** | **D2 · Fundamentals of GenAI** | **24 %** | Tokens, embeddings, temperature / Top-P / Top-K, context window, hallucinations | [AIF-C01 overview](../aws-ai-practitioner/README.en.md) |

### 2.2 Blend360 All Star (30-min reasoning + 90-min technical in English)

| Priority | Block | Practical weight | Target by Dec 16 | Where to train |
|---|---|---|---|---|
| **1** | **Timed SQL** | Critical | ≥ 30/35 without looking and 5/5 in the 60-min SQL challenge (~12 min/query) | [SQL guide](../02-sql/README.en.md) · [35 exercises](../02-sql/ejercicios.en.md) · [Simulator](../simulator/README.en.md) |
| **2** | **Abstract reasoning** | Eliminatory filter (30 min) | ≥ 24/30 in 30 min (≤ 60 s per figure using **FORMA-CPR**) | [Abstract reasoning](../01-razonamiento-abstracto/README.en.md) · [50 exercises](../01-razonamiento-abstracto/ejercicios.en.md) |
| **3** | **Python + pandas** | High | 25/25 in `ejercicios.py` + fluent `groupby`, `merge`, filtering and mutability rules | [Python](../03-python/README.en.md) · [pandas](../03-python/pandas.en.md) |
| **4** | **Statistics, A/B tests & ML** | High for Data Science track | ≥ 20/25 questions (p-value, Type I/II error, power, metrics, bias) | [Statistics and ML](../08-estadistica-y-ml/README.en.md) · [25 questions](../08-estadistica-y-ml/preguntas.en.md) |
| **5** | **Algorithms, DB & AWS Data** | Medium-high | Big O, code tracing, 3NF/ACID/OLTP-OLAP and AWS analytics stack | [Algorithms](../04-algoritmos-y-estructuras/README.en.md) · [Databases](../05-bases-de-datos/README.en.md) · [AWS](../06-aws/README.en.md) |

---

## 3. Fast decision rules (zero hesitation on exam day)

### 3.1 AIF-C01 customization cost ladder (lowest to highest cost)

```text
1. Prompt Engineering (zero/few-shot)   → Change output format or guide reasoning with NO new data or training (cheapest/fastest)
2. Context Engineering + RAG (KB)       → Private or frequently changing data + source citations + fewer hallucinations
3. Model Distillation                   → Transfer capability from a large "teacher" model to a smaller/faster "student" model to cut latency and cost
4. Fine-Tuning (labeled examples)       → Adapt tone, style or narrow task behavior using labeled pairs (requires Provisioned Throughput in Bedrock)
5. Continued Pre-training               → Teach domain jargon (medical, legal, finance) using large UNLABELED corpora
6. Pre-training from scratch            → Only when no suitable base model exists and you have petabytes of data + massive compute budget
```

> **Winning cue:** whenever the scenario asks for *"least operational overhead"* or *"daily updated company documents"*, eliminate Fine-Tuning immediately — the answer is **RAG with Amazon Bedrock Knowledge Bases**.

### 3.2 Six SQL patterns you must write from memory for Blend360

1. **Top-N per group (preserving ties):** `CTE` with `DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk` and outer `WHERE rnk <= 3`.
2. **Anti-join (customers with zero orders):** `LEFT JOIN orders o ON c.id = o.customer_id WHERE o.customer_id IS NULL`.
3. **Filtering a `LEFT JOIN` safely:** put filters on the right-hand table inside `ON`, **never** inside `WHERE` (putting them in `WHERE` silently turns the `LEFT JOIN` into an `INNER JOIN`).
4. **Month-over-month (MoM) change:** `LAG(revenue) OVER (ORDER BY month)` and multiply by `100.0` to avoid integer division.
5. **Conditional aggregation in one scan:** `SUM(CASE WHEN status = 'approved' THEN amount ELSE 0 END)` and `COUNT(CASE WHEN ... THEN 1 END)`.
6. **`WHERE` vs. `HAVING`:** `WHERE` filters rows before grouping; `HAVING` filters groups after `GROUP BY`.

---

## 4. Clock & question-reading protocol

- **Read the last sentence first** on long scenario questions: that is where the real question and qualifier live (*MOST cost-effective*, *NOT*, *SELECT TWO*).
- **Use the built-in quick timer at the top of every page** on this site (`1m`, `12m SQL`, `15m Py`, `30m Reason`): never practice SQL or multiple-choice untimed during the final stretch.
- **Language choice on AWS AIF-C01:** taking the exam in **Spanish (Latin America)** gives you a **"View in English"** toggle on every question to cross-check tricky translations; if you take it directly in English as a non-native speaker, request the free **ESL +30 minutes** accommodation *before* booking (120 min total).
- **The 60-second rule:** in abstract reasoning and multiple-choice questions, if you are stuck at 60 seconds, **pick your best elimination guess, flag it, and move on**. Easy points at the end carry the exact same weight as the hardest question.

---

## 5. Immediate next step

1. Open the **[Updated Study Plan (Dec 3 → 18 Sprint)](plan-de-estudio.en.md)** and check off today's tasks.
2. Review the **[AIF-C01 Retake Plan (ES)](../aws-ai-practitioner/guides/retake-plan.md)** for the intensive December schedule.
3. Log every mock exam and every trap in **[How to take a mock exam](../simulacros/README.en.md)** and **My progress** so your final review targets your exact weak spots.
