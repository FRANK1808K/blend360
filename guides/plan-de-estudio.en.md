# Study plan: Final 15-day sprint Dec 3 → Dec 18, 2026 (AWS AIF-C01 + Blend360)

[Español](plan-de-estudio.md) · **English**

> **Date change:** the Blend360 test moved to **Wednesday, December 16**. If you are starting now, follow the **[3-day crash plan](plan-de-choque.en.md)** instead of this page. This plan stays as a reference.
>
> **Two wins in 15 days: surgical execution for both exams.**
>
> - **Recommended window Dec 11–13 (target: Saturday, Dec 12):** **AWS Certified AI Practitioner (AIF-C01)** retake targeting **780+ / 1000**.
> - **~~Friday, December 18~~ Wednesday, December 16:** **Blend360 All Star** test (30-min abstract reasoning + 90-min technical test in English).
>
> Read the **[Master dual-exam strategy](estrategia-doble-examen.en.md)** first so you exploit the 35 % syllabus overlap between AWS and Blend360. Every checkbox on this page is saved automatically in your browser.

---

## 15-day sprint map (December 3 → 18)

```text
Dec 3 ──────────────── Dec 11 │ Dec 12 (goal) │ Dec 13 ───────── Dec 15 │ Dec 16–17 │ Dec 18
 SPRINT A: AIF-C01 Attack     │ AWS AIF-C01   │ SPRINT B: 100% Blend360 │ Final 48h │ BLEND360
 + daily Blend360 maintenance │ EXAM DAY      │ Immersion & Full Rehears│ review    │ EXAM DAY
```

| Stage | Dates | Primary focus | Non-negotiable daily routine |
|---|---|---|---|
| **Sprint A · Win AWS** | Dec 3 – 11 | AIF-C01 (v1.1 + D3 + D1 + D5 + D4 + 2 mocks ≥ 85 %) | 20 min reasoning + 25 min English/flashcards + 2 timed SQL/Python drills |
| **Day D1 · AWS Exam** | **Dec 12** *(flexible Dec 11–14)* | Pass **AWS AIF-C01** | Mental rest after the exam |
| **Sprint B · Blend360 Immersion** | Dec 13 – 15 | Hard timed SQL, Python/pandas, algorithms, stats/ML & 30+90 back-to-back rehearsal | 100 % focused on speed and accuracy in English |
| **Sprint C · Final 48 h** | Dec 16 – 17 | Cheat sheets, mistake notebook & rest | Max 2 h on Dec 17 · sleep 8 h |
| **Day D2 · Blend360 Exam** | **Dec 18** | **Blend360 All Star Test** (30 + 90 min) | Light warm-up + calm execution |

---

## Fixed daily routine (every day from Dec 3 to Dec 15)

| Block | Time | Direct resource |
|---|---|---|
| **Timed abstract reasoning** | 15–20 min | [FORMA-CPR guide](../01-razonamiento-abstracto/README.en.md) · [Simulator](../simulator/README.en.md) |
| **Technical English + Anki** | 25–30 min | [How to read questions](../english/como-leer-preguntas.en.md) · [Blend flashcards](../flashcards/README.en.md) · [AIF flashcards](../aws-ai-practitioner/flashcards/README.md) |
| **Core daily block** | 2–3 h | Follow the day-by-day checklist below |

---

## SPRINT A · Ace the AWS AIF-C01 retake while keeping Blend360 sharp (Dec 3 – 12)

Pair this schedule with the **[AIF-C01 Retake Plan](../aws-ai-practitioner/guides/retake-plan.md)** for domain-level diagnosis.

### Thursday, Dec 3 · Day 1: v1.1 Exam Guide additions + launch

- [ ] **AWS:** study all [v1.1 Exam Guide changes](../aws-ai-practitioner/domains/00-exam-guide-v1.1-changes.md) (Agentic AI, MCP, AgentCore Identity/Policy, Strands, Kiro, AWS Transform, token pricing and *context engineering*).
- [ ] **AWS:** review the [Exam Playbook](../aws-ai-practitioner/guides/exam-playbook.md) (decide today: LATAM Spanish with *"View in English"* toggle, or English with **ESL +30 min**).
- [ ] **Blend360:** solve 2 window-function queries against a 12-min clock in [SQL exercises](../02-sql/ejercicios.en.md) + 15 min of figures in the [simulator](../simulator/README.en.md).

### Friday, Dec 4 · Day 2: Domain 3 (28 %) Part I — Deep Bedrock

- [ ] **AWS:** [Domain 3](../aws-ai-practitioner/domains/03-applications-foundation-models/README.md) §1: model selection, **Knowledge Bases (RAG)**, **Bedrock Agents**, **Guardrails**, **Prompt Management**, and customization (RAG vs. Fine-tuning vs. Distillation).
- [ ] **AWS:** review the architecture of [Lab 01 — RAG with Bedrock](../aws-ai-practitioner/labs/lab-01-rag-bedrock-knowledge-bases/README.md) (chunking, embeddings, OpenSearch Serverless, IAM).
- [ ] **Blend360:** [Python guide](../03-python/README.en.md) classic traps + 4 quick exercises in the [simulator code lab](../simulator/README.en.md).

### Saturday, Dec 5 · Day 3: Domain 3 Part II + Blend360 Technical Mock #1

- [ ] **AWS (morning):** [Domain 3](../aws-ai-practitioner/domains/03-applications-foundation-models/README.md) §2–5: **Bedrock vs. SageMaker JumpStart**, managed AI services (Textract, Comprehend, Rekognition, Lex, Transcribe, Polly, Q Business/Developer, Amazon Quick) and evaluation (**LLM-as-a-judge**, ROUGE, BLEU, BERTScore).
- [ ] **AWS:** complete [D3 Questions](../aws-ai-practitioner/practice-questions/domain-03-questions.md) + D3 section of [Confusable pairs](../aws-ai-practitioner/cheatsheets/confusable-pairs.md).
- [ ] **Blend360 (afternoon, strict 90 min):** take [Technical Mock #1](../simulacros/simulacro-tecnico-01.en.md) under real exam conditions and log your misses in My progress.

### Sunday, Dec 6 · Day 4: Domain 1 (20 %) + Shared Statistics/ML

- [ ] **AWS + Blend360 (2-for-1):** all of [Domain 1](../aws-ai-practitioner/domains/01-fundamentals-ai-ml/README.md) (AI/ML/DL/GenAI/Agentic, supervised/unsupervised/RLHF, SageMaker AI lifecycle, **traditional ML vs. FMs under regulatory constraints**, and FP/FN → Precision vs. Recall vs. F1 vs. AUC-ROC).
- [ ] **AWS:** answer [D1 Questions](../aws-ai-practitioner/practice-questions/domain-01-questions.md).
- [ ] **Blend360:** reinforce with [Statistics and ML](../08-estadistica-y-ml/README.en.md) (A/B tests, p-value, overfitting) + review Saturday's mock mistakes.

### Monday, Dec 7 · Day 5: Domain 5 (14 %) — Security, pricing & governance (highest trap density)

- [ ] **AWS:** all of [Domain 5](../aws-ai-practitioner/domains/05-security-compliance-governance/README.md): shared responsibility, Scoping Matrix, IAM, **VPC PrivateLink**, KMS, **Macie** (PII in S3), **CloudTrail vs. Bedrock Model Invocation Logging**, pricing (**On-Demand vs. Batch -50 % vs. Provisioned Throughput**), and hallucination *grounding*.
- [ ] **AWS:** answer [D5 Questions](../aws-ai-practitioner/practice-questions/domain-05-questions.md).
- [ ] **Blend360:** review [AWS cloud fundamentals](../06-aws/README.en.md) + 2 hard SQL exercises (`LEFT JOIN`, `HAVING`, `LAG/LEAD`).

### Tuesday, Dec 8 · Day 6: Domain 4 (14 %) + Domain 2 (24 %) + 40-Scenario Matrix

- [ ] **AWS:** [Domain 4](../aws-ai-practitioner/domains/04-responsible-ai/README.md) (**SageMaker Clarify** vs. **Model Monitor** vs. **Model Cards** vs. **A2I** vs. **Bedrock Guardrails**) + [D4 Questions](../aws-ai-practitioner/practice-questions/domain-04-questions.md).
- [ ] **AWS:** brisk review of [Domain 2](../aws-ai-practitioner/domains/02-fundamentals-generative-ai/README.md) (tokens, temperature/Top-P/Top-K) + [D2 Questions](../aws-ai-practitioner/practice-questions/domain-02-questions.md).
- [ ] **AWS:** solve all 40 cases in the [Decision Matrix](../aws-ai-practitioner/cheatsheets/exam-decision-matrix.md) without peeking.
- [ ] **Blend360:** 20 min of timed abstract reasoning.

### Wednesday, Dec 9 · Day 7: AIF-C01 Mock Exam 01 + Deep Debrief

- [ ] **AWS (strict 90 min):** take **[Mock Exam 01 in English (65 questions)](../aws-ai-practitioner/practice-questions/en/mock-exam-01.md)** or in the [AIF-C01 Simulator](../aws-ai-practitioner/simulator/README.md) (goal: **≥ 85 %**).
- [ ] **AWS:** classify every mistake and review all [Confusable pairs](../aws-ai-practitioner/cheatsheets/confusable-pairs.md).
- [ ] **Blend360:** 2 Python/pandas problems ([pandas](../03-python/pandas.en.md)) + 15 min English vocabulary.

### Thursday, Dec 10 · Day 8: AIF-C01 Mock Exam 02 (Hard scenarios) + Lock Exam Slot

- [ ] **AWS (strict 90 min):** take **[Mock Exam 02 in English](../aws-ai-practitioner/practice-questions/en/mock-exam-02.md)** (goal: **≥ 80–85 %** and no domain below 70 %).
- [ ] **AWS:** run 2 weak-domain drill rounds in the [AIF-C01 Simulator](../aws-ai-practitioner/simulator/README.md).
- [ ] **Logistics:** confirm your AWS exam booking (ideally **Saturday, Dec 12 or Sunday, Dec 13**) and set your exact date on the home countdown card.

### Friday, Dec 11 · Day 9: AIF-C01 Final 48-hour review (fresh mind)

- [ ] **AWS:** follow the [AIF-C01 Final 48h Review](../aws-ai-practitioner/cheatsheets/final-review-48h.md) + [ES–EN Glossary](../aws-ai-practitioner/cheatsheets/glossary.md). Zero new topics.
- [ ] **Blend360 (light):** 15 min of flashcards only and get 8 hours of sleep.

### Saturday, Dec 12 · Day 10: AWS CERTIFIED AI PRACTITIONER (AIF-C01) EXAM DAY

- [ ] Execute the [Playbook](../aws-ai-practitioner/guides/exam-playbook.md) protocol: read the last sentence first, spot qualifiers (*MOST cost-effective*, *LEAST overhead*), flag doubts and review at the end.
- [ ] Take the afternoon off to recharge for the final 5-day Blend360 push.

---

## SPRINT B · 100 % Blend360 All Star Immersion (Dec 13 – 15)

With AWS behind you, channel 100 % of your focus into coding speed, analytical sharpness, and abstract reasoning.

### Sunday, Dec 13 · Day 11: Full SQL Mastery + Databases & AWS Analytics

- [ ] **Timed SQL pressure test (60 min):** complete the **5-query SQL Challenge** in the [Blend360 Simulator](../simulator/README.en.md) (goal: 5/5).
- [ ] **SQL:** redo key exercises `16, 21, 26, 28, 32, 34 and 35` in [02-sql/ejercicios.en.md](../02-sql/ejercicios.en.md) **without looking**.
- [ ] **DB + AWS Data:** review [Databases](../05-bases-de-datos/README.en.md) (3NF, ACID, indexes, OLTP/OLAP, star schema) + [Data analytics on AWS](../06-aws/analisis-de-datos.en.md) + [30 AWS questions](../06-aws/preguntas.en.md).
- [ ] **Reasoning:** 1 full 30-min mock in the simulator (goal ≥ 24/30).

### Monday, Dec 14 · Day 12: Python, Algorithms, Statistics/ML & Interview English

- [ ] **Python + Algorithms:** finish/redo remaining exercises in the [simulator code lab](../simulator/README.en.md) + [Algorithms & Big O](../04-algoritmos-y-estructuras/README.en.md).
- [ ] **Cases + Stats/ML:** review [Problem solving (UMPIRE)](../07-resolucion-de-problemas/README.en.md) and answer the [25 Statistics & ML questions](../08-estadistica-y-ml/preguntas.en.md).
- [ ] **English & Interview:** practice your self-introduction and 3 STAR stories out loud from [Interview and phrases](../english/entrevista-y-frases.en.md) + [English exercises](../english/ejercicios-ingles.en.md).

### Tuesday, Dec 15 · Day 13: Full Dress Rehearsal (30 + 90 min back to back)

- [ ] **Uninterrupted dress rehearsal (120 min):** in the [Blend360 Simulator](../simulator/README.en.md), run the **Full Assessment** (30-min reasoning + 90-min technical in English back to back, phone away).
- [ ] **Post-mortem:** log your score in My progress, write every miss in the mistake notebook, and drill only the missed concepts.

---

## SPRINT C · Final 48 h & Blend360 Exam Day (Dec 16 – 18)

- [ ] **Wednesday, Dec 16:** follow the 48-hour block in [repaso-final-48h.en.md](../cheatsheets/repaso-final-48h.en.md): read all 5 [cheat sheets](../cheatsheets/README.en.md) and your mistake notebook.
- [ ] **Thursday, Dec 17:** max 2 light hours (flashcards + spoken English intro), check webcam/mic/internet, and sleep 8 hours.
- [ ] **Friday, Dec 18 · BLEND360 ALL STAR EXAM:** scratch paper with `A1..Z26` alphabet and SQL order (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`), strict 60-sec cap per reasoning item, and clean working solutions first in code. **Go claim the second win!**

---

## Readiness checkpoints before each exam

| Exam / Block | Safe minimum target | Where to verify |
|---|---|---|
| **AWS AIF-C01 (before sitting)** | ≥ 85 % on Mock 01, ≥ 80 % on Mock 02 & 40/40 on Decision Matrix | [AIF-C01 Simulator](../aws-ai-practitioner/simulator/README.md) |
| **Blend360 · SQL** | ≥ 30/35 exercises without looking + 5/5 SQL Challenge (≤ 12 min/query) | [SQL Code Lab](../simulator/README.en.md) |
| **Blend360 · Python & Algorithms** | 25/25 Python + ≥ 17/20 Algorithms | [Python Code Lab](../simulator/README.en.md) |
| **Blend360 · Reasoning (30 min)** | ≥ 24/30 consistently | [Reasoning Simulator](../simulator/README.en.md) |
| **Blend360 · Technical in English** | ≥ 34/40 (85 %) | [Technical Mock #1](../simulacros/simulacro-tecnico-01.en.md) + Simulator |

---

<details>
<summary>Historical reference: original 8-week roadmap (Oct 26 → Dec 18)</summary>

Summary of the full 8-week baseline syllabus prior to this final sprint:

- **Weeks 1–3 (Oct 26 – Nov 16):** first pass through all 5 AIF-C01 domains, cloud fundamentals in `06-aws`, SQL 1–21, and reasoning series A–F.
- **Week 4 (Nov 17 – 22):** SQL 22–35 (CASE and window functions) + Python theory + `ejercicios.py` 1–13.
- **Week 5 (Nov 23 – 29):** Python 14–25 + `pandas.en.md` + algorithms theory & first 11 problems + spoken English introduction.
- **Week 6 (Nov 30 – Dec 6):** 9 intermediate algorithm problems + `05-databases` + `07-problem-solving` + `08-statistics-and-ml`.
- **Weeks 7–8 (Dec 7 – 18):** upgraded into **Sprints A, B, and C** above.

</details>
