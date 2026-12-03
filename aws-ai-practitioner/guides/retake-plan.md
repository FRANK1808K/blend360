# Plan de Reintento AIF-C01 — Sprint Definitivo antes del 18 de diciembre (Meta: 780+ / 1000)

> **Misión actual (diciembre de 2026):** presentar y aprobar **AWS Certified AI Practitioner (AIF-C01)** antes del examen de Blend360 del 18 de diciembre (ventana ideal recomendada: **11–13 de diciembre**, p. ej. **sábado 12 de diciembre**).
>
> **Base diagnóstica previa:** puntuación escalada **630 / 1000** (aprobado: **700**).
>
> | Dominio | Peso | Diagnóstico previo | Meta en simulacros antes de presentar |
> |---|---|---|---|
> | D1 — Fundamentos de IA y ML | 20 % | Necesita mejora | **≥ 85 %** |
> | D2 — Fundamentos de IA generativa | 24 % | ✓ Cumple competencias | **≥ 85 %** (mantener) |
> | D3 — Aplicaciones de modelos fundacionales | 28 % | Necesita mejora | **≥ 85 %** (máxima prioridad) |
> | D4 — IA responsable | 14 % | Necesita mejora | **≥ 80 %** |
> | D5 — Seguridad, cumplimiento y gobernanza | 14 % | Necesita mejora | **≥ 80 %** |

---

## 1. Diagnóstico quirúrgico: cómo subir de 630 a 780+ en 9 días

1. **Estás a solo ~4–6 preguntas netas del aprobado (700), pero vamos por 780+.** La calificación es **compensatoria** en toda la prueba: asegurar D3 (28 %) + D1 (20 %) + las preguntas directas de D4/D5 (28 %) dispara tu puntaje por encima de 780.
2. **El fallo clásico del primer intento no es conceptual, es de mapeo a servicios y calificadores AWS:** saber qué es RAG o qué es sesgo no basta; el examen pregunta *qué herramienta exacta de AWS* resuelve el problema con *"menor carga operativa"* (*least operational overhead*), *"menor costo"* o *"sin que el tráfico salga a internet"*.
3. **La guía v1.1 define preguntas nuevas que regalan puntos si las leíste:** IA agéntica, **MCP**, **Amazon Bedrock AgentCore** (Identity, Policy en Cedar, Memory, Gateway), **Strands Agents**, **Kiro**, **AWS Transform**, **Amazon Quick**, *context engineering*, *model distillation*, precios por token y *grounding* anti-alucinaciones. Empieza hoy por [Novedades v1.1](../domains/00-exam-guide-v1.1-changes.md).

### Autodiagnóstico rápido (marca tus puntos de fuga)

- [ ] Confundo servicios cercanos (`Comprehend` vs. `Textract` vs. `Rekognition`; `Lex` vs. `Q Business` vs. `Bedrock`; `Bedrock` vs. `SageMaker JumpStart`).
- [ ] Dudo en servicios nuevos de v1.1 (`Bedrock Agents` vs. `AgentCore` vs. `Strands` vs. `Kiro` vs. `AWS Transform`).
- [ ] Me lío con métricas (`Precision` vs. `Recall` vs. `F1` vs. `AUC-ROC`, o `ROUGE` vs. `BLEU` vs. `BERTScore` vs. `LLM-as-a-judge`).
- [ ] Mezclo herramientas de gobernanza (`Clarify` vs. `Model Monitor` vs. `Model Cards` vs. `Guardrails` vs. `A2I`).
- [ ] Pierdo puntos en seguridad/auditoría/costos (`CloudTrail` vs. *Model Invocation Logging*; `PrivateLink`; `Macie`; `On-Demand` vs. `Batch` vs. `Provisioned Throughput`).
- [ ] Me faltó tiempo o una traducción me confundió → revisa hoy [idioma y ESL +30 min en el Playbook](exam-playbook.md#1-inscripción-decisiones-que-cambian-tu-resultado).

---

## 2. Las 10 trampas de escenario que deciden el examen (léelas todos los días)

| Si el escenario pide… | La respuesta ganadora en AWS es… | Trampa que debes descartar |
|---|---|---|
| Responder con **documentos internos que cambian a diario/semanalmente** y citar fuentes con mínimo esfuerzo | **RAG con Amazon Bedrock Knowledge Bases** | Fine-tuning (caro, lento, no actualiza hechos dinámicos) |
| Datos **tabulares estructurados** + **explicar cada decisión a un regulador** (crédito, salud, seguros) con baja latencia | **ML tradicional en SageMaker AI** (XGBoost / Linear Learner) + **SageMaker Clarify** (SHAP) | Usar un LLM/FM gigante (caja negra, más caro y no determinista) |
| **Reducir costo y latencia** de un FM grande manteniendo alta calidad en una tarea repetitiva | **Model Distillation** en Amazon Bedrock (modelo *teacher* → *student*) | Pre-entrenar un modelo desde cero |
| Cambiar **tono, estilo o formato específico** con miles de pares entrada→salida etiquetados | **Fine-tuning** (nota: en Bedrock inferencia sobre modelo custom exige **Provisioned Throughput**) | RAG (sirve para inyectar conocimiento, no estilo) |
| Procesar **decenas de miles de resúmenes nocturnos sin urgencia de tiempo real** al menor costo | **Amazon Bedrock Batch Inference** (~50 % de descuento frente a On-Demand) | Provisioned Throughput (solo compensa con tráfico constante 24/7) |
| Auditar **quién creó/borró un guardrail o invocó acciones administrativas** vs. **ver el prompt y respuesta exactos enviados al FM** | Administración = **AWS CloudTrail** · Prompts y salidas = **Bedrock Model Invocation Logging** (S3 / CloudWatch Logs) | Creer que CloudTrail guarda el texto del prompt |
| Detectar y enmascarar **PII en tiempo real en prompts/respuestas**, bloquear temas prohibidos y validar **contextual grounding** contra alucinaciones | **Amazon Bedrock Guardrails** | Amazon Macie (Macie descubre PII en buckets **S3**, no filtra prompts en vivo) |
| Detectar **sesgo en datos/modelo y explicabilidad (SHAP)** vs. detectar **degradación de calidad o data drift en producción** | Sesgo + SHAP = **SageMaker Clarify** · Drift continuo en producción = **SageMaker Model Monitor** | Confundir Clarify con Monitor o con Model Cards (documentación estática) |
| Que los datos hacia Bedrock o SageMaker **no pasen por internet público** desde tu VPC | **AWS PrivateLink** (VPC Interface Endpoint) | Internet Gateway o NAT Gateway |
| Evitar que un agente sufra *prompt injection* y ejecute herramientas no autorizadas en producción multi-framework | **Amazon Bedrock AgentCore** (**Policy in AgentCore** con Cedar evaluada *fuera* del LLM + **AgentCore Identity**) | Confiar solo en instrucciones dentro del *system prompt* |

---

## 3. Calendario Sprint de 10 días (3 → 12 de diciembre de 2026)

Integrado con tu preparación de Blend360 (ver [Plan de estudio completo](../../guides/plan-de-estudio.md)). Dedicación AIF-C01: **2–2,5 h/día**.

| Día | Fecha | Bloque de ataque AIF-C01 | Entregable verificable | Hecho |
|---|---|---|---|---|
| **1** | Jue 3 dic | Leer completas las **[Novedades v1.1](../domains/00-exam-guide-v1.1-changes.md)** + decidir idioma/ESL en [Playbook](exam-playbook.md) | Explicar sin mirar MCP, AgentCore, Strands, Kiro, Transform y precios por token | [ ] |
| **2** | Vie 4 dic | **[D3](../domains/03-applications-foundation-models/README.md) §1**: Bedrock, Knowledge Bases, Agents, Guardrails, Prompt Management, Distillation + [Lab 01 RAG](../labs/lab-01-rag-bedrock-knowledge-bases/README.md) | Dibujar flujo RAG + saber cuándo usar PE vs. RAG vs. FT vs. Distillation | [ ] |
| **3** | Sáb 5 dic | **[D3](../domains/03-applications-foundation-models/README.md) §2–5**: Bedrock vs. JumpStart, Servicios IA (Textract/Comprehend/Rekognition/Lex/Q/Quick), evaluación (ROUGE/BLEU/LLM-as-a-judge) + [Preguntas D3](../practice-questions/domain-03-questions.md) | ≥ 5/6 en D3 + dominar tabla "cuándo NO usar cada servicio" | [ ] |
| **4** | Dom 6 dic | **[D1](../domains/01-fundamentals-ai-ml/README.md)** completo: tipos de aprendizaje, ciclo ML en SageMaker, ML clásico vs. FM y métricas (Precision/Recall/F1/AUC/RMSE) + [Preguntas D1](../practice-questions/domain-01-questions.md) | Hacer de memoria tabla FP/FN → métrica + ≥ 5/6 en D1 | [ ] |
| **5** | Lun 7 dic | **[D5](../domains/05-security-compliance-governance/README.md)** completo: responsabilidad compartida, IAM, PrivateLink, KMS, Macie, CloudTrail vs. Invocation Logging, costos y grounding + [Preguntas D5](../practice-questions/domain-05-questions.md) | ≥ 5/6 en D5 + cero dudas en seguridad y precios | [ ] |
| **6** | Mar 8 dic | **[D4](../domains/04-responsible-ai/README.md)** (Clarify, Model Monitor, Model Cards, A2I, Guardrails) + repaso **[D2](../domains/02-fundamentals-generative-ai/README.md)** + los 40 casos de la **[Matriz de decisión](../cheatsheets/exam-decision-matrix.md)** | ≥ 5/6 en D4 y D2 + ≥ 36/40 en la matriz sin mirar | [ ] |
| **7** | Mié 9 dic | **[Simulacro 01 (65 preg · 90 min)](../practice-questions/mock-exam-01.md)** en el [Simulador](../simulator/README.md) + revisión exhaustiva con [Pares que se confunden](../cheatsheets/confusable-pairs.md) | **≥ 85 %** en Simulacro 01 + todos los fallos registrados | [ ] |
| **8** | Jue 10 dic | **[Simulacro 02 de escenarios (65 preg · 90 min)](../practice-questions/mock-exam-02.md)** + 2 rondas de refuerzo en dominios débiles en el simulador + **confirmar reserva del examen** | **≥ 80–85 %** en Simulacro 02 y ningún dominio < 70 % | [ ] |
| **9** | Vie 11 dic | **[Repaso final 48 h](../cheatsheets/final-review-48h.md)** + [Glosario ES–EN](../cheatsheets/glossary.md) + tus pares confundidos anotados. Nada nuevo | Mente descansada y dormir 8 h | [ ] |
| **10** | **Sáb 12 dic** *(o dom 13)* | **EXAMEN AWS CERTIFIED AI PRACTITIONER (AIF-C01)** | **¡700+ asegurado y paso libre al sprint final de Blend360!** | [ ] |

---

## 4. Hábito diario de 15 minutos (del 3 al 11 de diciembre)

1. **15 tarjetas** del [mazo Anki de AIF-C01](../flashcards/README.md).
2. **10 preguntas rápidas** en modo *"Refuerzo D1 · D3 · D4 · D5"* del [simulador interactivo](../simulator/README.md).
3. Cada error se anota como **regla de una línea** ("Palabra clave X → Servicio Y, no Z").

---

## 5. Lista de verificación antes de entrar al examen

Solo entra a presentar cuando puedas marcar las cinco:

- [ ] Obtuve **≥ 85 %** en el [Simulacro 01](../practice-questions/mock-exam-01.md) y **≥ 80 %** en el [Simulacro 02](../practice-questions/mock-exam-02.md) cronometrados.
- [ ] Ningún dominio quedó por debajo del **70 %** en el reporte del simulador.
- [ ] Resuelvo los 40 escenarios de la [matriz de decisión](../cheatsheets/exam-decision-matrix.md) y distingo todos los [pares que se confunden](../cheatsheets/confusable-pairs.md).
- [ ] Puedo explicar en 20 segundos: *RAG vs. Fine-tuning vs. Distillation*, *Bedrock vs. JumpStart*, *CloudTrail vs. Invocation Logging*, *Precision vs. Recall*, *Clarify vs. Model Monitor vs. Guardrails* y *Bedrock Agents vs. AgentCore*.
- [ ] Tengo claros mis tiempos en los 90 min: **primera pasada a ~1 min/pregunta**, marcar las dudosas sin atascarme más de 75 s y usar los últimos 15–20 min para revisar marcadas.

---

## 6. Nota sobre inscripción e inversión

- Tras cualquier intento no aprobado, la política de AWS exige **14 días naturales de espera** (ya cumplidos de sobra).
- El examen cuesta **USD 100** (revisa en tu cuenta de AWS Certification si tienes algún *voucher* vigente o beneficio empresarial/académico).
- Si lo presentas en **español (Latinoamérica)**, recuerda usar el botón **"Ver en inglés"** ante cualquier término raro traducido; si lo presentas en **inglés**, pide antes de pagar/agendar el beneficio gratuito **ESL +30 minutos** ([pasos exactos aquí](exam-playbook.md#12-cómo-pedir-esl-30-solo-si-haces-el-examen-en-inglés)).
