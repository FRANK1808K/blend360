# Plan de estudio: Sprint final 3 → 18 de diciembre de 2026 (AWS AIF-C01 + Blend360)

**Español** · [English](plan-de-estudio.en.md)

> **Cambio de fecha:** la prueba Blend360 pasó al **miércoles 16 de diciembre**. Si empiezas ahora, sigue el **[Plan de choque de 3 días](plan-de-choque.md)** en vez de esta página. Este plan queda como referencia.
>
> **Dos victorias en 15 días: orden quirúrgico para ganar ambos exámenes.**
>
> - **Ventana recomendada 11–13 de diciembre (meta: sábado 12 dic):** reintento **AWS Certified AI Practitioner (AIF-C01)** con objetivo **780+ / 1000**.
> - **~~Viernes 18~~ Miércoles 16 de diciembre:** prueba **Blend360 All Star** (razonamiento abstracto 30 min + prueba técnica 90 min en inglés).
>
> Lee primero la **[Estrategia maestra del doble examen](estrategia-doble-examen.md)** para aprovechar el 35 % de temario compartido entre AWS y Blend360. Todas las casillas de esta página se guardan automáticamente en tu navegador.

---

## Mapa del Sprint de 15 días (3 → 18 de diciembre)

```text
Dic 3 ──────────────── Dic 11 │ Dic 12 (meta) │ Dic 13 ───────── Dic 15 │ Dic 16–17 │ Dic 18
 SPRINT A: Ataque AIF-C01     │ EXAMEN AWS    │ SPRINT B: Inmersión     │ Repaso    │ EXAMEN
 + mantenimiento diario Blend │ AIF-C01       │ 100 % Blend360 All Star │ final 48h │ BLEND360
```

| Etapa | Fechas | Foco principal | Rutina blindada diaria (no negociable) |
|---|---|---|---|
| **Sprint A · Victoria AWS** | 3 – 11 dic | AIF-C01 (v1.1 + D3 + D1 + D5 + D4 + 2 simulacros ≥ 85 %) | 20 min razonamiento + 25 min inglés/flashcards + 2 retos cortos SQL/Python |
| **Día D1 · Examen AWS** | **12 dic** *(ajustable 11–14 dic)* | Presentar y aprobar **AWS AIF-C01** | Descanso mental tras el examen |
| **Sprint B · Inmersión Blend360** | 13 – 15 dic | SQL difícil con reloj, Python/pandas, algoritmos, estadística/ML y ensayo real 30+90 min | 100 % enfocado en velocidad y precisión en inglés |
| **Sprint C · Recta final 48 h** | 16 – 17 dic | Cheatsheets, cuaderno de errores y descanso | Máximo 2 h el 17 dic · dormir 8 h |
| **Día D2 · Examen Blend360** | **18 dic** | **Prueba Blend360 All Star** (30 + 90 min) | Calentamiento ligero + ejecución fría |

---

## Rutina diaria fija (todos los días del 3 al 15 de diciembre)

| Bloque | Tiempo | Recurso directo |
|---|---|---|
| **Razonamiento abstracto con reloj** | 15–20 min | [Guía FORMA-CPR](../01-razonamiento-abstracto/README.md) · [Simulador](../simulator/README.md) |
| **Inglés técnico + Anki** | 25–30 min | [Cómo leer preguntas](../english/como-leer-preguntas.md) · [Flashcards Blend](../flashcards/README.md) · [Flashcards AIF](../aws-ai-practitioner/flashcards/README.md) |
| **Bloque nuclear del día** | 2–3 h | Sigue la lista día por día aquí abajo |

---

## SPRINT A · Ganar el reintento de AWS AIF-C01 manteniendo músculo Blend360 (3 – 12 dic)

Usa en paralelo el **[Plan de reintento AIF-C01](../aws-ai-practitioner/guides/retake-plan.md)** si quieres profundizar en el diagnóstico por dominio.

### Jueves 3 dic · Día 1: Novedades v1.1 + arranque de choque

- [ ] **AWS:** estudia completas las [Novedades de la guía v1.1](../aws-ai-practitioner/domains/00-exam-guide-v1.1-changes.md) (IA agéntica, MCP, AgentCore Identity/Policy, Strands, Kiro, AWS Transform, precios por token y *context engineering*).
- [ ] **AWS:** revisa tu estrategia en el [Playbook del examen](../aws-ai-practitioner/guides/exam-playbook.md) (decide hoy: español LATAM con botón *"Ver en inglés"* o inglés con **ESL +30 min**).
- [ ] **Blend360:** resuelve con cronómetro (12 min c/u) 2 consultas de ventana en [SQL ejercicios](../02-sql/ejercicios.md) + 15 min de figuras en el [simulador](../simulator/README.md).

### Viernes 4 dic · Día 2: Dominio 3 (28 %) Parte I — Bedrock a fondo

- [ ] **AWS:** [Dominio 3](../aws-ai-practitioner/domains/03-applications-foundation-models/README.md) §1: selección de modelos, **Knowledge Bases (RAG)**, **Bedrock Agents**, **Guardrails**, **Prompt Management** y personalización (RAG vs. Fine-tuning vs. Distillation).
- [ ] **AWS:** repasa la arquitectura del [Lab 01 — RAG con Bedrock](../aws-ai-practitioner/labs/lab-01-rag-bedrock-knowledge-bases/README.md) (chunking, embeddings, OpenSearch Serverless, IAM).
- [ ] **Blend360:** [Python README](../03-python/README.md) trampas clásicas + 4 ejercicios rápidos en el laboratorio del [simulador](../simulator/README.md).

### Sábado 5 dic · Día 3: Dominio 3 Parte II + Simulacro Técnico Blend360 #1

- [ ] **AWS (mañana):** [Dominio 3](../aws-ai-practitioner/domains/03-applications-foundation-models/README.md) §2–5: **Bedrock vs. SageMaker JumpStart**, servicios de IA aplicada (Textract, Comprehend, Rekognition, Lex, Transcribe, Polly, Q Business/Developer, Amazon Quick) y evaluación (**LLM-as-a-judge**, ROUGE, BLEU, BERTScore).
- [ ] **AWS:** responde [Preguntas D3](../aws-ai-practitioner/practice-questions/domain-03-questions.md) + sección D3 de [Pares que se confunden](../aws-ai-practitioner/cheatsheets/confusable-pairs.md).
- [ ] **Blend360 (tarde, 90 min reales):** presenta el [Simulacro técnico #1](../simulacros/simulacro-tecnico-01.md) con cronómetro y anota cada fallo en Mi progreso.

### Domingo 6 dic · Día 4: Dominio 1 (20 %) + Estadística/ML compartida

- [ ] **AWS + Blend360 (2×1):** [Dominio 1](../aws-ai-practitioner/domains/01-fundamentals-ai-ml/README.md) completo (AI/ML/DL/GenAI/Agéntica, supervisado/no supervisado/RLHF, ciclo ML en SageMaker AI, **ML tradicional vs. FMs en entornos regulados** y matriz FP/FN → Precision vs. Recall vs. F1 vs. AUC-ROC).
- [ ] **AWS:** responde [Preguntas D1](../aws-ai-practitioner/practice-questions/domain-01-questions.md).
- [ ] **Blend360:** refuerza con [Estadística y ML](../08-estadistica-y-ml/README.md) (pruebas A/B, p-valor, sobreajuste) + corrige tus errores del simulacro técnico del sábado.

### Lunes 7 dic · Día 5: Dominio 5 (14 %) — Seguridad, costos y gobernanza (donde más puntos se pierden)

- [ ] **AWS:** [Dominio 5](../aws-ai-practitioner/domains/05-security-compliance-governance/README.md) completo: responsabilidad compartida, Scoping Matrix, IAM, **VPC PrivateLink**, KMS, **Macie** (PII en S3), **CloudTrail vs. Bedrock Model Invocation Logging**, costos (**On-Demand vs. Batch -50 % vs. Provisioned Throughput**) y detección de alucinaciones / *grounding*.
- [ ] **AWS:** responde [Preguntas D5](../aws-ai-practitioner/practice-questions/domain-05-questions.md).
- [ ] **Blend360:** repasa [Fundamentos AWS](../06-aws/README.md) + 2 ejercicios difíciles de SQL (`LEFT JOIN`, `HAVING`, `LAG/LEAD`).

### Martes 8 dic · Día 6: Dominio 4 (14 %) + Dominio 2 (24 %) + Matriz de 40 escenarios

- [ ] **AWS:** [Dominio 4](../aws-ai-practitioner/domains/04-responsible-ai/README.md) (**SageMaker Clarify** vs. **Model Monitor** vs. **Model Cards** vs. **A2I** vs. **Bedrock Guardrails**) + [Preguntas D4](../aws-ai-practitioner/practice-questions/domain-04-questions.md).
- [ ] **AWS:** repaso ágil del [Dominio 2](../aws-ai-practitioner/domains/02-fundamentals-generative-ai/README.md) (tokens, temperatura/Top-P/Top-K) + [Preguntas D2](../aws-ai-practitioner/practice-questions/domain-02-questions.md).
- [ ] **AWS:** resuelve sin mirar los 40 casos de la [Matriz de decisión](../aws-ai-practitioner/cheatsheets/exam-decision-matrix.md).
- [ ] **Blend360:** 20 min de razonamiento abstracto cronometrado.

### Miércoles 9 dic · Día 7: Simulacro AIF-C01 #01 + Corrección profunda

- [ ] **AWS (90 min estrictos):** presenta el **[Simulacro 01 (65 preguntas)](../aws-ai-practitioner/practice-questions/mock-exam-01.md)** o en el [Simulador AIF-C01](../aws-ai-practitioner/simulator/README.md) (meta: **≥ 85 %**).
- [ ] **AWS:** clasifica cada error y repasa [Pares que se confunden](../aws-ai-practitioner/cheatsheets/confusable-pairs.md) completo.
- [ ] **Blend360:** 2 problemas de Python/pandas ([pandas.md](../03-python/pandas.md)) + 15 min de vocabulario en inglés.

### Jueves 10 dic · Día 8: Simulacro AIF-C01 #02 (Escenarios difíciles) + Reserva confirmada

- [ ] **AWS (90 min estrictos):** presenta el **[Simulacro 02 de escenarios](../aws-ai-practitioner/practice-questions/mock-exam-02.md)** (meta: **≥ 80–85 %** y ningún dominio < 70 %).
- [ ] **AWS:** haz 2 rondas cortas en modo **"Refuerzo de dominios débiles"** en el [Simulador AIF-C01](../aws-ai-practitioner/simulator/README.md).
- [ ] **Logística:** confirma tu cita del examen AWS (idealmente para el **sábado 12 o domingo 13 de diciembre**) y actualiza la fecha en el contador de la portada.

### Viernes 11 dic · Día 9: Repaso final 48 h AIF-C01 (mente fresca)

- [ ] **AWS:** sigue el [Repaso final 48 h de AIF-C01](../aws-ai-practitioner/cheatsheets/final-review-48h.md) + [Glosario ES–EN](../aws-ai-practitioner/cheatsheets/glossary.md). Cero temas nuevos.
- [ ] **Blend360 (ligero):** solo 15 min de flashcards y descansar 8 horas.

### Sábado 12 dic · Día 10: EXAMEN AWS CERTIFIED AI PRACTITIONER (AIF-C01)

- [ ] Aplica el protocolo del [Playbook](../aws-ai-practitioner/guides/exam-playbook.md): lee la última frase primero, detecta calificadores (*MOST cost-effective*, *LEAST overhead*), marca dudosas y revisa al final.
- [ ] Tarde libre para recargar energía antes de los 5 días finales de Blend360.

---

## SPRINT B · Inmersión Total Blend360 All Star (13 – 15 dic)

Con AWS superado, dedicas el 100 % de tu energía a velocidad de código, precisión analítica y razonamiento.

### Domingo 13 dic · Día 11: Dominio total de SQL + Datos y AWS Analytics

- [ ] **SQL bajo presión (60 min):** completa el **Reto SQL de 5 consultas** en el [Simulador Blend360](../simulator/README.md) (meta: 5/5).
- [ ] **SQL:** repite **sin mirar** los ejercicios clave `16, 21, 26, 28, 32, 34 y 35` de [02-sql/ejercicios.md](../02-sql/ejercicios.md).
- [ ] **BD + AWS Data:** repasa [Bases de datos](../05-bases-de-datos/README.md) (3NF, ACID, índices, OLTP/OLAP, esquema estrella) + [Análisis de datos en AWS](../06-aws/analisis-de-datos.md) + [30 preguntas AWS](../06-aws/preguntas.md).
- [ ] **Razonamiento:** 1 simulacro completo de 30 min en el simulador (meta ≥ 24/30).

### Lunes 14 dic · Día 12: Python, Algoritmos, Estadística/ML e Inglés de Entrevista

- [ ] **Python + Algoritmos:** completa/repasa los ejercicios pendientes en el laboratorio del [simulador](../simulator/README.md) + [Algoritmos y Big O](../04-algoritmos-y-estructuras/README.md).
- [ ] **Casos + Estadística/ML:** repasa [Resolución de problemas (UMPIRE)](../07-resolucion-de-problemas/README.md) y responde las [25 preguntas de Estadística y ML](../08-estadistica-y-ml/preguntas.md).
- [ ] **Inglés y Entrevista:** practica en voz alta tu presentación personal y 3 historias STAR de [entrevista-y-frases.md](../english/entrevista-y-frases.md) + [ejercicios de inglés](../english/ejercicios-ingles.md).

### Martes 15 dic · Día 13: Ensayo General Real (30 + 90 min seguidos)

- [ ] **Ensayo general sin interrupciones (120 min):** en el [Simulador Blend360](../simulator/README.md), presenta **Evaluación completa** (30 min razonamiento + 90 min técnico en inglés seguidos, sin celular).
- [ ] **Post-mortem:** registra tu puntaje en Mi progreso, documenta cada error en el cuaderno de errores y repasa únicamente los puntos fallados.

---

## SPRINT C · Recta final 48 h y Examen Blend360 (16 – 18 dic)

- [ ] **Miércoles 16 dic:** sigue el bloque de 48 h de [repaso-final-48h.md](../cheatsheets/repaso-final-48h.md): lee los 5 [cheatsheets](../cheatsheets/README.md) y tu cuaderno de errores.
- [ ] **Jueves 17 dic:** máximo 2 horas suaves (flashcards + presentación en inglés), verifica cámara/micrófono/internet y duerme 8 horas.
- [ ] **Viernes 18 dic · EXAMEN BLEND360 ALL STAR:** papel borrador con alfabeto `A1..Z26` y orden SQL (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`), control estricto de 60 s por pregunta en razonamiento y entregas limpias en código. **¡A coronar los dos exámenes!**

---

## Metas de control antes de cada examen

| Examen / Bloque | Meta mínima segura | Cómo verificarla |
|---|---|---|
| **AWS AIF-C01 (antes de reservar/presentar)** | ≥ 85 % en Simulacro 01, ≥ 80 % en Simulacro 02 y 40/40 en Matriz de decisión | [Simulador AIF-C01](../aws-ai-practitioner/simulator/README.md) |
| **Blend360 · SQL** | ≥ 30/35 ejercicios sin mirar + 5/5 en Reto SQL (≤ 12 min/consulta) | [Laboratorio SQL](../simulator/README.md) |
| **Blend360 · Python y Algoritmos** | 25/25 en Python + ≥ 17/20 en Algoritmos | [Laboratorio Python](../simulator/README.md) |
| **Blend360 · Razonamiento (30 min)** | ≥ 24/30 consistente | [Simulador Razonamiento](../simulator/README.md) |
| **Blend360 · Técnico en inglés** | ≥ 34/40 (85 %) | [Simulacro técnico #1](../simulacros/simulacro-tecnico-01.md) + Simulador |

---

<details>
<summary>Ver referencia histórica: plan original de 8 semanas (26 oct → 18 dic)</summary>

Si quieres revisar qué cubría cada semana de la ruta larga original:

- **Semanas 1–3 (26 oct – 16 nov):** primera vuelta completa a los 5 dominios de AIF-C01, fundamentos de nube en `06-aws`, SQL 1–21 y razonamiento A–F.
- **Semana 4 (17 – 22 nov):** SQL 22–35 (CASE y funciones de ventana) + teoría Python + `ejercicios.py` 1–13.
- **Semana 5 (23 – 29 nov):** Python 14–25 + `pandas.md` + teoría de algoritmos y primeros 11 problemas + presentación personal en inglés.
- **Semana 6 (30 nov – 6 dic):** 9 problemas intermedios de algoritmos + `05-bases-de-datos` + `07-resolucion-de-problemas` + `08-estadistica-y-ml`.
- **Semanas 7–8 (7 – 18 dic):** integradas y potenciadas arriba en los **Sprints A, B y C**.

</details>
