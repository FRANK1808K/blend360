# Estrategia maestra: cómo ganar AWS AIF-C01 y Blend360 antes del 18 de diciembre

**Español** · [English](estrategia-doble-examen.en.md)

> **Objetivo:** aprobar con holgura (**780+ / 1000**) el reintento de **AWS Certified AI Practitioner (AIF-C01)** antes del 18 de diciembre (ventana ideal: **11–13 de diciembre**) y llegar al **viernes 18 de diciembre** con ritmo de competencia para superar la prueba de **Blend360 All Star** (razonamiento 30 min + técnica 90 min en inglés).

---

## 1. Por qué preparar los dos juntos multiplica tus puntos

Estudiar ambos exámenes no duplica el trabajo: **cerca del 35 % del temario técnico se cruza directamente** porque Blend360 es **AWS Premier Tier Services Partner** con competencias oficiales en **Data & Analytics** y **Generative AI**.

| Bloque compartido | Qué te preguntan en AWS AIF-C01 | Qué te preguntan en Blend360 All Star | Dónde repasarlo |
|---|---|---|---|
| **Fundamentos de nube y seguridad AWS** | Responsabilidad compartida, IAM (mínimo privilegio), VPC PrivateLink, KMS, S3, CloudTrail vs. CloudWatch, precios | Qué es AWS, IAM, S3, seguridad de datos, costos bajo demanda vs. reservados | [AWS fundamentos](../06-aws/README.md) · [AIF D5](../aws-ai-practitioner/domains/05-security-compliance-governance/README.md) |
| **Ecosistema de datos en AWS** | S3 como data lake de IA, Glue/Data Wrangler para preparar datos, Athena, Aurora/OpenSearch para vectores, QuickSight / Amazon Quick | Arquitectura completa: S3 → Glue → Athena → Redshift → EMR → Kinesis → QuickSight → Lake Formation | [Análisis de datos en AWS](../06-aws/analisis-de-datos.md) · [30 preguntas AWS](../06-aws/preguntas.md) |
| **Machine learning y métricas** | Supervisado/no supervisado/refuerzo (RLHF), overfitting/underfitting, matriz de confusión, Precision, Recall, F1, AUC-ROC, RMSE/MAE | Selección de métricas de negocio, sesgo-varianza, validación cruzada, pruebas A/B, regresión y clasificación | [Estadística y ML](../08-estadistica-y-ml/README.md) · [AIF D1](../aws-ai-practitioner/domains/01-fundamentals-ai-ml/README.md) |
| **Comprensión rápida en inglés** | Enunciados largos de escenario con calificadores (*MOST cost-effective*, *LEAST operational overhead*, *NOT*) | Toda la prueba técnica de 90 min es en inglés bajo presión de tiempo | [Cómo leer preguntas](../english/como-leer-preguntas.md) |

---

## 2. Mapa de retorno por hora (dónde se ganan los dos exámenes)

### 2.1 AWS Certified AI Practitioner (AIF-C01 · guía v1.1)

Necesitas **700 / 1000** (apunta a **≥ 85 %** en simulacros para tener margen amplio). Los puntos más rentables para un reintento están en pasar de "saber qué es GenAI" a **elegir el servicio exacto de AWS según la restricción del enunciado**:

| Prioridad | Dominio | Peso | Qué define la respuesta correcta en el examen | Recursos clave |
|---|---|---|---|---|
| **1** | **D3 · Aplicaciones de FMs** | **28 %** | Elegir entre Prompting, RAG (Knowledge Bases), Fine-tuning y Distillation; Bedrock Agents vs. AgentCore vs. JumpStart vs. Servicios IA pre-entrenados | [Dominio 3](../aws-ai-practitioner/domains/03-applications-foundation-models/README.md) · [Matriz 40 escenarios](../aws-ai-practitioner/cheatsheets/exam-decision-matrix.md) |
| **2** | **Novedades guía v1.1** | Transversal | IA agéntica, **MCP**, **AgentCore** (Identity, Policy en Cedar, Memory, Gateway), **Strands**, **Kiro**, **AWS Transform**, precios por token y *context engineering* | [Novedades v1.1](../aws-ai-practitioner/domains/00-exam-guide-v1.1-changes.md) |
| **3** | **D1 · Fundamentos IA/ML** | **20 %** | Cuándo usar **ML tradicional (datos tabulares + explicabilidad regulatoria)** frente a FMs; Precision vs. Recall; fases de SageMaker AI | [Dominio 1](../aws-ai-practitioner/domains/01-fundamentals-ai-ml/README.md) |
| **4** | **D5 · Seguridad y gobernanza** | **14 %** | **CloudTrail** (API calls) vs. **Invocation Logging** (prompts/respuestas); **PrivateLink**; **Macie** (PII en S3); costos **On-Demand vs. Batch (-50 %) vs. Provisioned Throughput**; grounding anti-alucinación | [Dominio 5](../aws-ai-practitioner/domains/05-security-compliance-governance/README.md) |
| **5** | **D4 · IA responsable** | **14 %** | **Clarify** (sesgo + SHAP) vs. **Model Monitor** (drift en producción) vs. **Guardrails** (PII/filtros/grounding en Bedrock) vs. **Model Cards** (documentación) vs. **A2I** (revisión humana) | [Dominio 4](../aws-ai-practitioner/domains/04-responsible-ai/README.md) · [Pares que se confunden](../aws-ai-practitioner/cheatsheets/confusable-pairs.md) |
| **Mantener** | **D2 · Fundamentos GenAI** | **24 %** | Tokens, embeddings, temperatura / Top-P / Top-K, ventana de contexto, alucinaciones | [Dominio 2](../aws-ai-practitioner/domains/02-fundamentals-generative-ai/README.md) |

### 2.2 Blend360 All Star (30 min razonamiento + 90 min técnica en inglés)

| Prioridad | Bloque | Peso práctico | Meta antes del 16 dic | Dónde entrenar |
|---|---|---|---|---|
| **1** | **SQL contra reloj** | Crítico | ≥ 30/35 sin mirar y 5/5 en reto de 60 min (~12 min/consulta) | [Guía SQL](../02-sql/README.md) · [35 ejercicios](../02-sql/ejercicios.md) · [Simulador](../simulator/README.md) |
| **2** | **Razonamiento abstracto** | Filtro eliminatorio (30 min) | ≥ 24/30 en 30 min (≤ 60 s por figura con checklist **FORMA-CPR**) | [Razonamiento](../01-razonamiento-abstracto/README.md) · [50 ejercicios](../01-razonamiento-abstracto/ejercicios.md) |
| **3** | **Python + pandas** | Alto | 25/25 en `ejercicios.py` + dominar `groupby`, `merge`, filtrado y tipos mutables | [Python](../03-python/README.md) · [pandas](../03-python/pandas.md) |
| **4** | **Estadística, pruebas A/B y ML** | Alto en ruta Data Science | ≥ 20/25 preguntas (p-valor, error Tipo I/II, poder, métricas, sesgo) | [Estadística y ML](../08-estadistica-y-ml/README.md) · [25 preguntas](../08-estadistica-y-ml/preguntas.md) |
| **5** | **Algoritmos, BD y AWS Data** | Medio-alto | Complejidad Big O, trazado de código, 3NF/ACID/OLTP-OLAP y pipeline AWS | [Algoritmos](../04-algoritmos-y-estructuras/README.md) · [Bases de datos](../05-bases-de-datos/README.md) · [AWS](../06-aws/README.md) |

---

## 3. Reglas rápidas de decisión (para no dudar en el examen)

### 3.1 Escalera de personalización en AIF-C01 (de menor a mayor costo)

```text
1. Prompt Engineering (zero/few-shot)   → Cambiar formato o guiar razonamiento SIN datos nuevos ni entrenamiento (más barato/rápido)
2. Context Engineering + RAG (KB)       → Datos privados o que cambian con frecuencia + citar fuentes + reducir alucinaciones
3. Model Distillation                   → Transferir capacidad de un modelo grande ("teacher") a uno pequeño/rápido ("student") para bajar latencia y costo
4. Fine-Tuning (instrucciones/etiquetas)→ Adaptar estilo, tono o tarea muy específica con ejemplos etiquetados (requiere Provisioned Throughput en Bedrock)
5. Continued Pre-training               → Enseñar jerga o vocabulario de un dominio (médico, legal, financiero) con grandes corpus SIN etiquetar
6. Pre-training desde cero              → Solo si no existe ningún modelo base adecuado y tienes presupuesto millonario + petabytes de datos
```

> **Pista ganadora:** si el enunciado pide *"menor carga operativa"* (*least operational overhead*) o *"datos actualizados diariamente"*, descarta Fine-Tuning: la respuesta es **RAG con Amazon Bedrock Knowledge Bases**.

### 3.2 Los 6 patrones de SQL que debes escribir de memoria en Blend360

1. **Top-N por grupo (sin perder empates):** `CTE` con `DENSE_RANK() OVER (PARTITION BY depto ORDER BY salario DESC) AS rnk` y afuera `WHERE rnk <= 3`.
2. **Anti-join (clientes sin compras):** `LEFT JOIN pedidos p ON c.id = p.cliente_id WHERE p.cliente_id IS NULL`.
3. **Filtro en `LEFT JOIN` sin romper los nulos:** condiciones sobre la tabla derecha van en el `ON`, **nunca** en el `WHERE` (si las pones en `WHERE`, conviertes el `LEFT JOIN` en `INNER JOIN`).
4. **Cambio mes a mes (MoM) o racha:** `LAG(ventas) OVER (ORDER BY mes)` y multiplicar por `100.0` para evitar división entera.
5. **Agregación condicional en una sola pasada:** `SUM(CASE WHEN estado = 'aprobado' THEN monto ELSE 0 END)` y `COUNT(CASE WHEN ... THEN 1 END)`.
6. **`WHERE` vs. `HAVING`:** `WHERE` filtra filas antes de agrupar; `HAVING` filtra grupos después de `GROUP BY`.

---

## 4. Protocolo de reloj y lectura de enunciados

- **Lee la última oración primero** en preguntas largas en inglés: ahí está la pregunta real y la restricción (*MOST cost-effective*, *NOT*, *SELECT TWO*).
- **Usa el cronómetro integrado en la barra superior de cada página** de este sitio (`1m`, `12m SQL`, `15m Py`, `30m Raz`): no practiques SQL ni opción múltiple sin reloj en estas dos últimas semanas.
- **Idioma en AWS AIF-C01:** si presentas el examen en **español (Latinoamérica)** tienes el botón **"Ver en inglés"** en cada pregunta para evitar traducciones ambiguas; si decides presentarlo directamente en inglés, solicita antes de agendar la acomodación gratuita **ESL +30 minutos** (120 min en total). Ver [playbook del examen](../aws-ai-practitioner/guides/exam-playbook.md).
- **Regla de los 60 segundos:** en razonamiento abstracto y en preguntas de opción múltiple, si a los 60 segundos estás bloqueado, **elige tu mejor descarte, marca la pregunta y avanza**. Los puntos fáciles del final valen exactamente lo mismo que la pregunta más difícil.

---

## 5. Siguiente paso inmediato

1. Abre el **[Plan de estudio actualizado (Sprint 3 → 18 dic)](plan-de-estudio.md)** y marca las tareas de hoy.
2. Si vienes de un intento previo en AWS, revisa el **[Plan de reintento AIF-C01](../aws-ai-practitioner/guides/retake-plan.md)** con la ruta intensiva de diciembre.
3. Registra cada simulacro y cada trampa en **[Mi progreso](../simulacros/README.md)** para llegar al examen repasando únicamente tus puntos débiles.
