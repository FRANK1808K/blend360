# Plan de choque: 3 días para la prueba Blend360 (examen el miércoles 16 de diciembre)

**Español** · [English](plan-de-choque.en.md)

> **Ya llegó el correo con las pruebas exactas.** Sigue la **[Guía express: las 6 pruebas de mañana](examen-manana.md)**.
>
> **La situación:** empiezas de cero el **domingo 13** y la prueba es el **miércoles 16 de diciembre**. Tienes **3 días**. No vas a verlo todo, y no hace falta: este plan va **solo por lo que más puntos da por hora** (regla 80/20). Haz las tareas **en orden**. Las casillas se guardan en tu navegador.
>
> **Si un día tienes poco tiempo**, haz solo las tareas marcadas con **★** (unas 4 horas al día). Con eso ya llegas con lo esencial.

---

## Lo que vale cada parte

| Parte | Duración | Qué hay | Dónde se ganan los puntos |
|---|---|---|---|
| **Razonamiento abstracto** | 30 min | Series de figuras, matrices 3×3, dominós, cubos | Conocer las 8 reglas que se repiten (FORMA-CPR) y no gastar más de 60 s por figura |
| **Prueba técnica** (en español) | 90 min | SQL · Python · AWS y datos · algoritmos · bases de datos · resolución de problemas | **SQL es lo que más pesa** (los candidatos reportan ~5 consultas, ~12 min cada una). Después Python con listas y diccionarios, y las preguntas teóricas de opción múltiple |

## Cómo es TestGorilla (y qué cambia)

La prueba se presenta en **[TestGorilla](https://www.testgorilla.com/)**. Esto es lo que dicen su centro de ayuda y sus páginas de pruebas:

| Regla de TestGorilla | Qué haces tú |
|---|---|
| **No puedes volver** a una pregunta anterior. Si te saltas una, se pierde (cuenta como mala). | **Responde siempre** tu mejor opción antes de avanzar. Olvídate de "marcar y volver al final". |
| La evaluación se arma con **varias pruebas cortas** (casi todas de **10 min**; las de código, de 10 a 30 min), cada una con su **cronómetro**, que no se pausa. | Mira el reloj de **cada** prueba, no el total. |
| Puedes **descansar entre pruebas** cuando la plataforma lo ofrece, nunca dentro de una. | Entre prueba y prueba: agua, respirar 1 minuto, seguir. |
| Muchas pruebas empiezan con **preguntas de práctica que no cuentan**. | Úsalas para entender los botones y el editor sin estrés. |
| **Cámara:** toma fotos periódicas. Si sales de la pestaña o mueves el mouse fuera de la página, la pregunta se oculta y **el reloj sigue corriendo**. | **No abras otra pestaña** (ni buscador ni apuntes): queda registrado y pierdes tiempo. Cierra todo lo demás antes de empezar. |
| La prueba de **razonamiento abstracto** de TestGorilla es de **50 figuras en 10 minutos** (~12 s cada una) y se califica **comparándote con otros**: acertar 25 de 50 puede dejarte por encima del 85 % de los candidatos. | Velocidad: usa el **descarte de 15 s** (aísla un elemento, elimina opciones). No te angusties si no terminas: casi nadie termina. Blend360 puede combinarla con otras pruebas cognitivas hasta sumar 30 min. |
| Las pruebas de **SQL de código** de TestGorilla usan **SQLite** (el mismo motor del laboratorio del simulador). Se califican con **casos de prueba ocultos** que incluyen casos borde. | Practica en el laboratorio sin miedo: la sintaxis es la misma. Revisa NULL, empates y "incluido el cero". Usa **exactamente** las columnas, los nombres y el orden que pide el enunciado: el corrector de TestGorilla no es tan flexible como el del simulador. |
| En las de **Python de código** ves **algunos** casos de prueba; al entregar, se califica con **otros ocultos** (excepciones y casos borde). | Que pasen los casos visibles no basta: prueba tú lista vacía, un elemento, negativos y empates antes de entregar. |

> **Pregunta al reclutador** (si aún puedes): qué pruebas de TestGorilla incluye la evaluación, si se permite **papel y lápiz** o calculadora y si hay un orden fijo. Mensaje: *"¿Me podrían decir qué pruebas de TestGorilla incluye la evaluación y si se permite usar papel de borrador?"*

## Lo que NO vas a estudiar (y está bien)

Para que no pierdas tiempo ni te angusties, **sáltate esto**:

- Todo el material de **AWS AI Practitioner (AIF-C01)**: es otro examen.
- El módulo de **inglés**: la prueba técnica es en español.
- El plan de 15 días y el de 8 semanas.
- Los notebooks largos de estadística, pandas a fondo y clases (POO).
- Los problemas avanzados de grafos (`count_islands`, `shortest_path`) y la programación dinámica.
- Las secciones de "profundizar" de cada tema.

---

## Antes de empezar (hoy, 15 minutos)

- [ ] ★ Busca el **correo de citación** y anota: **hora exacta** (ojo con la zona horaria), **pruebas de TestGorilla** que incluye (a veces el correo las lista), si hay **cámara** y si puedes usar **papel**.
- [ ] Si no sabes qué motor de SQL usa la prueba ni si es de opción múltiple o de código, pregúntale al reclutador. Tienes las preguntas sugeridas en [Qué evalúa Blend360](que-evalua-blend360.md).
- [ ] Abre el [Simulador y laboratorio](../simulator/README.md) y en la portada elige **preguntas en español**: la prueba técnica es en español.
- [ ] **Regla para todos tus simulacros:** como en TestGorilla, **no uses el botón "Anterior" ni vuelvas a preguntas marcadas**. Entrena como vas a jugar.

---

## Día 1 · Domingo 13: SQL desde cero + razonamiento

**Meta del día:** escribir solo, sin mirar, consultas con `WHERE`, `GROUP BY`, `HAVING` y `JOIN`.

| Bloque | Tarea | Tiempo |
|---|---|---|
| Mañana | Razonamiento: aprender las reglas | 45 min |
| Mañana | SQL básico y agregaciones | 2 h |
| Tarde | SQL con JOIN | 1 h 30 min |
| Tarde | Primer simulacro de razonamiento | 45 min |
| Tarde | SQL: subconsultas, CTE y CASE | 1 h 30 min |
| Noche | Leer enunciados sin caer en trampas | 30 min |

- [ ] ★ **Razonamiento (45 min):** lee del [README de razonamiento](../01-razonamiento-abstracto/README.md) las partes **2** (tipos de pregunta), **3** (checklist **FORMA-CPR**, rotaciones, matrices, dominós y cubos) y **4** (estrategia de 30 min y descarte en 15 s). Después haz 10 figuras en **Práctica por tema** del simulador, sin reloj.
- [ ] ★ **SQL, base (15 min):** lee el [cheatsheet de SQL](../cheatsheets/sql.md). Fíjate sobre todo en el **orden de ejecución**: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.
- [ ] ★ **SQL 1–10 (1 h 45 min):** en el **Laboratorio SQL** del simulador resuelve los ejercicios **1 a 10** (filtros, NULL, `LIKE`, `DISTINCT`, `GROUP BY`, `HAVING`). Escribe la consulta tú, ejecútala y compara. Si en 10 minutos no sale, mira la solución, entiéndela y **vuelve a escribirla sin mirar**.
- [ ] ★ **SQL 11–16, JOIN (1 h 30 min):** `INNER JOIN`, clientes sin pedidos (`LEFT JOIN … WHERE b.id IS NULL`), self join y el 16 (gasto por cliente, incluido el cero). **El 12 y el 16 salen mucho en las pruebas.**
- [ ] ★ **Simulacro de razonamiento (45 min):** en el simulador, el simulacro **Razonamiento abstracto** (30 preguntas · 30 min) con reloj. Después revisa **solo las que fallaste** e identifica qué regla de FORMA-CPR no viste.
- [ ] **SQL 17–24 (1 h 30 min):** mayor que el promedio, subconsulta correlacionada, segundo salario más alto, CTE, `CASE WHEN` y agregación condicional.
- [ ] ★ **Enunciados y términos (30 min):** lee las dos últimas tablas de la **chuleta** (al final de esta página): las palabras que cambian la respuesta (NO, EXCEPTO, al menos, más de, cada, ambos, incluido el cero…) y los términos técnicos en español (por ejemplo, *exactitud* vs. *precisión*).
- [ ] Antes de dormir, cuéntate en voz alta (en español está bien) qué hace cada cláusula de SQL. Duerme 7–8 horas: la memoria se fija mientras duermes.

---

## Día 2 · Lunes 14: SQL avanzado + Python + algoritmos

**Meta del día:** dominar las funciones de ventana (lo "difícil" que reportan los candidatos) y resolver problemas de Python con listas y diccionarios.

| Bloque | Tarea | Tiempo |
|---|---|---|
| Mañana | SQL: funciones de ventana | 2 h 30 min |
| Mañana | Python: lo esencial | 45 min |
| Tarde | Python: ejercicios en el laboratorio | 2 h |
| Tarde | Algoritmos y Big O | 1 h |
| Noche | Segundo simulacro de razonamiento | 45 min |

- [ ] ★ **SQL 25–32 (2 h):** `ROW_NUMBER`, `RANK` y `DENSE_RANK` (empates 1, 2, 3 · 1, 1, 3 · 1, 1, 2), mejor pagado por departamento, total acumulado, crecimiento mes a mes (`LAG`), participación sobre el total, top 2 por categoría. **El patrón clave:** calcular la ventana en una CTE y filtrar afuera.
- [ ] **SQL 33–35 (30 min):** duplicados, compradores de dos categorías (`HAVING COUNT(DISTINCT …) = 2`), conversión.
- [ ] ★ **Python, lo esencial (45 min):** lee el [cheatsheet de Python](../cheatsheets/python.md) y, del [README de Python](../03-python/README.md), las partes **3** (listas, sets, diccionarios), **7** (herramientas que ahorran tiempo) y **10** (mutabilidad, la trampa #1).
- [ ] ★ **Python en el laboratorio (2 h):** en el **Laboratorio Python** del simulador, en este orden: `reverse_string`, `is_palindrome`, `fizzbuzz`, `remove_duplicates`, `word_frequency`, `are_anagrams`, `second_largest`, `count_by`, `average_by`, `top_n`, `two_sum`, `valid_parentheses`, `binary_search`, `max_profit`. Máximo 10 minutos por ejercicio; si no sale, mira la solución y repítela.
- [ ] ★ **Algoritmos (1 h):** lee el [cheatsheet de algoritmos](../cheatsheets/algoritmos.md) y, del [README de algoritmos](../04-algoritmos-y-estructuras/README.md), las partes **1** (Big O), **2** (estructuras) y **7** (trazado de pseudocódigo: sale mucho en opción múltiple).
- [ ] **Razonamiento (45 min):** otro simulacro de **Razonamiento abstracto** (salen preguntas nuevas) + revisión de errores. Esta vez **ve rápido** (~20 s por figura) y sin volver atrás, como en TestGorilla. Meta: subir el puntaje de ayer.
- [ ] Antes de dormir: rehaz de memoria el **SQL 26** (mejor pagado por departamento) en papel.

---

## Día 3 · Martes 15: teoría rápida + ensayo general + descanso

**Meta del día:** cubrir la teoría de opción múltiple, hacer un ensayo como el real y **llegar descansado**. Deja de estudiar a las **8 p. m.**

| Bloque | Tarea | Tiempo |
|---|---|---|
| Mañana | AWS y análisis de datos | 1 h 15 min |
| Mañana | Bases de datos | 45 min |
| Mañana | Estadística y ML | 45 min |
| Tarde | **Ensayo general 30 + 90 min seguidos** | 2 h |
| Tarde | Revisión de errores | 45 min |
| Noche | Logística y descanso | 30 min |

- [ ] ★ **AWS (1 h 15 min):** lee el [cheatsheet de AWS y bases de datos](../cheatsheets/aws-y-bases-de-datos.md) (la tabla "necesidad → servicio" es lo más preguntado) y la parte **4** (tabla de decisión rápida) de [Análisis de datos en AWS](../06-aws/analisis-de-datos.md). Después responde las [30 preguntas de AWS](../06-aws/preguntas.md).
- [ ] ★ **Bases de datos (45 min):** en el mismo cheatsheet, el bloque de bases de datos: llaves, **1NF/2NF/3NF**, **ACID**, índices, **OLTP vs. OLAP**, esquema estrella, ETL vs. ELT, SQL vs. NoSQL.
- [ ] **Estadística y ML (45 min):** lee el [cheatsheet de estadística y ML](../cheatsheets/estadistica-ml.md) y responde las [preguntas de estadística y ML](../08-estadistica-y-ml/preguntas.md). Lo mínimo: media vs. mediana, p-valor, prueba A/B, overfitting, precision vs. recall.
- [ ] ★ **Ensayo general (2 h):** en el simulador, la **Evaluación completa**: razonamiento (30 min) → técnica de opción múltiple (50 min) → consultas SQL (40 min), seguidas. Celular lejos, preguntas en español y papel de borrador, como el día real.
- [ ] ★ **Revisión (45 min):** por cada error escribe **una regla corta** ("`LEFT JOIN` + filtro en el `WHERE` = `INNER`"). Esa lista es lo único que vas a releer mañana.
- [ ] ★ **Logística (30 min):** computador cargado, cargador, internet, cámara y micrófono probados; documento de identidad; agua; papel y lápiz si están permitidos; alarma puesta. Cierra las actualizaciones automáticas.
- [ ] Lee una vez la **chuleta** de abajo y **a dormir 8 horas**. Nada de estudiar de madrugada: rinde más el sueño que una hora extra.

---

## Día del examen · Miércoles 16

- [ ] Desayuna. Repasa **solo** tu lista de errores y la chuleta (15 min). Nada nuevo.
- [ ] Conéctate **15 minutos antes**.
- [ ] En el borrador escribe: el alfabeto con números **A1 B2 C3 … Z26**, el orden SQL `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` y las letras **FORMA-CPR**.
- [ ] **Razonamiento:** mira primero las opciones (te dicen qué cambia), aísla un elemento y descarta. Si no ves la regla en pocos segundos → **responde tu mejor opción y sigue**: no hay vuelta atrás. Si es la prueba de 50 figuras en 10 minutos, ve rápido: no hace falta terminarla para quedar bien.
- [ ] **Técnica:** cada prueba tiene su reloj. En las de código, primero haz que pasen **los casos visibles**, luego revisa los casos borde (NULL, empates, lista vacía) y entrega **antes** de que se acabe el tiempo. Usa las columnas y los nombres exactos que pide el enunciado.
- [ ] **Enunciados:** lee primero la **última oración** (lo que piden). Busca NO, EXCEPTO, al menos, más de, cada, ambos, incluido el cero.
- [ ] **Nunca dejes una pregunta en blanco:** en TestGorilla, saltarla cuenta como mala.
- [ ] **No salgas de la pestaña** ni abras el buscador: la pregunta se oculta y el reloj sigue.
- [ ] Si una pregunta te bloquea, respira, marca tu mejor opción y sigue: **una pregunta no define el resultado**.

---

## Chuleta: lo que tienes que recordar

### Razonamiento

- **FORMA-CPR:** **F**orma · **O**rientación (rotación, espejo) · **R**elleno · **M**ovimiento · **A**umento (cantidad) · **C**ombinación (suma, XOR) · **P**roporción (tamaño) · **R**epetición (ciclo).
- Casi siempre hay **2 o 3 reglas a la vez**, cada una sobre un elemento distinto. Analiza cada elemento por separado.
- Matrices: revisa **filas**, luego **columnas**, luego diagonales. "Cada fila tiene una vez cada figura" es la regla más común.
- Dominós: cada mitad va de 0 a 6 y es **circular** (después del 6 viene el 0). Analiza arriba y abajo por separado.
- Cubos: dos caras separadas por **una** cara en el desplegado son **opuestas** y **nunca** se ven juntas.
- Series de letras: pásalas a números (A = 1 … Z = 26) y busca +1, +2, ×2 o alternancias.

### SQL

- `WHERE` filtra **filas** (antes de agrupar); `HAVING` filtra **grupos** (con `COUNT`, `SUM`…).
- `= NULL` nunca funciona: usa `IS NULL`. `COUNT(*)` cuenta todo; `COUNT(col)` ignora los NULL.
- Toda columna del `SELECT` que no esté en un agregado va en el `GROUP BY`.
- "Sin pedidos", "nunca vendidos" → `LEFT JOIN … WHERE b.id IS NULL` (o `NOT EXISTS`).
- `LEFT JOIN` + filtro sobre la tabla derecha en el `WHERE` = `INNER JOIN`. Ese filtro va en el `ON`.
- "Incluido el cero" → `LEFT JOIN` + `COALESCE(SUM(x), 0)`.
- División entera: `100.0 * a / b`. Redondear: `ROUND(x, 2)`.
- Empates (9000, 9000, 7000): `ROW_NUMBER` 1, 2, 3 · `RANK` 1, 1, 3 · `DENSE_RANK` 1, 1, 2.
- **Top N por grupo:** `ROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC)` en una CTE, y afuera `WHERE rn <= N`. No se puede filtrar una ventana en el mismo `WHERE`.
- Acumulado: `SUM(x) OVER (ORDER BY fecha)`. Fila anterior: `LAG(x)`. % del total: `x * 100.0 / SUM(x) OVER ()`.
- "Compró A **y** B" → `GROUP BY cliente HAVING COUNT(DISTINCT categoría) = 2`.
- Duplicados → `GROUP BY cols HAVING COUNT(*) > 1`. `UNION` quita duplicados; `UNION ALL` no.
- No uses palabras reservadas como alias (`or`, `order`, `group`, `select`): usa `o`, `ord`, `t1`.

### Python

- Contar → `dict` o `collections.Counter`. Agrupar → `defaultdict(list)` o `defaultdict(int)`.
- `.sort()` ordena la lista y devuelve `None`; `sorted()` devuelve una lista nueva. Ordenar por valor: `sorted(d.items(), key=lambda kv: kv[1], reverse=True)`.
- `b = a` **no copia** la lista: usa `a[:]` o `a.copy()`. Nunca uses `[]` como valor por defecto de un parámetro.
- Invertir: `s[::-1]`. Quitar duplicados manteniendo el orden: `list(dict.fromkeys(xs))`.
- Buscar en un `set` o `dict` es O(1); en una lista es O(n). Para "¿ya lo vi?" usa un `set`.
- `range(n)` va de 0 a n − 1. `//` es división entera, `%` el residuo.
- Antes de entregar, prueba: lista vacía, un solo elemento, negativos, empates.

### Algoritmos y estructuras

- Big O de menor a mayor: **O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)**. Dos ciclos anidados sobre n = O(n²).
- Búsqueda binaria: O(log n) y **solo con datos ordenados**.
- Merge sort: O(n log n) siempre. Quick sort: O(n log n) en promedio y O(n²) en el peor caso. Bubble sort: O(n²).
- **Pila** = LIFO (el último que entra sale primero: deshacer, paréntesis). **Cola** = FIFO (BFS).
- Patrones: hash map (two sum), dos punteros, ventana deslizante, pila (paréntesis).
- Recursión: siempre necesita un **caso base**.

### Bases de datos

- **PK:** única y no nula. **FK:** apunta a la PK de otra tabla. N:M → tabla puente.
- **1NF:** valores atómicos. **2NF:** sin dependencias parciales. **3NF:** sin dependencias transitivas.
- **ACID:** Atomicidad (todo o nada), Consistencia, Aislamiento, Durabilidad.
- Índice: acelera las lecturas y hace más lentas las escrituras.
- **OLTP:** transacciones, normalizado, por filas. **OLAP:** análisis, esquema estrella (hechos + dimensiones), columnar.
- Data warehouse (estructurado, schema-on-write) vs. data lake (todo, schema-on-read).

### AWS y datos

- **S3:** almacenamiento de objetos / data lake. **Glue:** ETL + catálogo (crawler). **Athena:** SQL serverless sobre S3, cobra por datos escaneados (usa Parquet y particiones).
- **Redshift:** data warehouse. **EMR:** Spark/Hadoop. **Kinesis Data Streams:** tiempo real; **Firehose:** entrega sin código. **QuickSight:** dashboards.
- **RDS/Aurora:** relacional (OLTP). **DynamoDB:** NoSQL. **Lambda:** código sin servidores. **EC2:** máquinas virtuales.
- **IAM:** usuarios, grupos, **roles** (para servicios) y políticas; principio de **mínimo privilegio**.
- **CloudWatch:** métricas y logs. **CloudTrail:** quién hizo qué (auditoría).
- **Responsabilidad compartida:** AWS protege **la** nube; tú proteges lo que pones **en** la nube (datos, IAM, configuración).
- Precios: On-Demand · Reserved/Savings Plans (compromiso, más barato) · **Spot** (hasta −90 %, se puede interrumpir).

### Estadística y ML

- Mediana > media para datos con valores extremos (ingresos). Sesgo a la derecha → media > mediana.
- **p-valor < 0,05** → rechazas H₀ (el efecto es significativo). Error tipo I = falso positivo; tipo II = falso negativo.
- **Overfitting:** bien en train, mal en test. Solución: más datos, regularización, validación cruzada.
- **Precision:** importa cuando el falso positivo es caro. **Recall:** importa cuando el falso negativo es caro (fraude, enfermedad).
- Con clases desbalanceadas, la accuracy engaña: mira precision, recall o F1.
- Correlación no es causalidad. Supervisado = con etiqueta (regresión, clasificación); no supervisado = sin etiqueta (clustering).

### Palabras del enunciado que cambian la respuesta

| Si el enunciado dice… | Significa |
|---|---|
| **NO / EXCEPTO / es falsa** | Te piden la opción **incorrecta** |
| **el menor / el mayor** | Mínimo / máximo: `MIN`, `MAX` o `ORDER BY … LIMIT 1` |
| **al menos / como máximo** | ≥ / ≤ |
| **más de / menos de** | > / < (no incluye el número) |
| **cada / por** (ventas por mes) | `GROUP BY` |
| **ambos / los dos** (compró A y B) | `HAVING COUNT(DISTINCT …) = 2` |
| **únicos / distintos** | `DISTINCT` |
| **incluido el cero / aunque no tenga** | `LEFT JOIN` + `COALESCE(…, 0)` |
| **en caso de empate** | Mira cómo desempatar (`RANK` vs. `ROW_NUMBER`) |
| **de mayor a menor** | `ORDER BY … DESC` |

### Términos técnicos que pueden aparecer en español

El código sigue en inglés (`SELECT`, `JOIN`, `def`, `return`), pero los enunciados y las opciones pueden traducir los conceptos:

| En español | Es lo mismo que |
|---|---|
| Llave (clave) primaria / foránea | Primary key / foreign key |
| Almacén de datos · lago de datos | Data warehouse · data lake |
| Sin servidor | Serverless (Athena, Lambda, Glue) |
| Transmisión en tiempo real | Streaming (Kinesis) |
| Funciones de ventana · subconsulta · expresión de tabla común | Window functions · subquery · CTE |
| Pila · cola | Stack (LIFO) · queue (FIFO) |
| Complejidad temporal | Time complexity (Big O) |
| Sobreajuste · subajuste | Overfitting · underfitting |
| **Exactitud** | **Accuracy** (aciertos / total) |
| **Precisión** | **Precision** = TP / (TP + FP). Ojo: a veces traducen *accuracy* como "precisión"; si dice "porcentaje total de aciertos", es *accuracy* |
| Sensibilidad · exhaustividad | Recall = TP / (TP + FN) |
| Validación cruzada · conjunto de entrenamiento / prueba | Cross-validation · train / test set |

**¡Tú puedes!**
