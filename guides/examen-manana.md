# Guía express: las 6 pruebas de mañana

**Español** · [English](examen-manana.en.md)

> **Esta es la página que debes seguir hoy.** El correo de Blend dice exactamente qué pruebas vas a presentar. Aquí está, prueba por prueba, **qué esperar, qué repasar y qué practicar**, más un horario para hoy. Si te queda tiempo, el [plan de choque](plan-de-choque.md) tiene más detalle.

---

## Las pruebas, según el correo

| # | Prueba | Tiempo | Qué es en la práctica | Prioridad hoy |
|---|---|---|---|---|
| 1 | **Razonamiento abstracto** | 30 min | Figuras, series y matrices. El correo trae un enlace para **practicar primero** | Alta |
| 2a | **Programación: algoritmos de nivel básico** | 15 min | Escribir **una función** que resuelva un problema sencillo (contar, invertir, sumar dígitos, primos…) | Alta |
| 2b | **SQLite (programación): operaciones básicas de bases de datos** | 20 min | Escribir SQL de verdad: **consultar** (`SELECT`) y **modificar** datos (`INSERT`, `UPDATE`, `DELETE`, `CREATE TABLE`) | **Muy alta** |
| 2c | **Programación: estructuras de datos, arreglos** | **35 min** | Recorrer y transformar **listas**: la prueba más larga de todas | **Muy alta** |
| 2d | **AWS** | 10 min | Opción múltiple sobre servicios y conceptos **básicos** de la nube | Media |
| 2e | **Resolución de problemas** | 9 min | Opción múltiple: analizar situaciones, encontrar causas y elegir soluciones | Media |

**Lo que ya no tienes que estudiar:** estadística y ML, bases de datos teóricas (normalización, ACID), funciones de ventana avanzadas, pandas e inglés. **No están en el correo.**

---

## Horario para hoy

| Bloque | Qué haces | Tiempo |
|---|---|---|
| 1 | **Paso 1 del correo:** llena el formulario de registro | 10 min |
| 2 | **Razonamiento:** lee la [checklist FORMA-CPR](../01-razonamiento-abstracto/README.md) (partes 3 y 4) y haz el **"Practica primero"** del correo | 45 min |
| 3 | **SQLite:** chuleta de abajo + los 7 ejercicios de práctica + ejercicios 1–16 del laboratorio | 2 h |
| 4 | **Arreglos:** chuleta de abajo + los ejercicios de arreglos del laboratorio Python | 2 h |
| 5 | **Algoritmos básicos:** los ejercicios cortos del laboratorio Python | 45 min |
| 6 | **AWS + resolución de problemas:** leer las dos chuletas | 45 min |
| 7 | Un simulacro de **Razonamiento abstracto** de 30 min en el [simulador](../simulator/README.md) | 30 min |
| 8 | Preparar el computador, la cámara y el internet, y **dormir 8 horas** | — |

Si te falta tiempo, recorta los bloques 5 y 6, **nunca** el 3 ni el 4: SQLite y arreglos suman **55 minutos** de prueba y son código que se califica con casos de prueba.

---

## Reglas de TestGorilla (repaso rápido)

- **No puedes volver** a una pregunta anterior, y una pregunta saltada cuenta como mala. Responde siempre algo antes de avanzar.
- **Cada prueba tiene su propio reloj**, que no se pausa. **Entre pruebas sí puedes descansar**: usa esos minutos para respirar y tomar agua.
- **No salgas de la pestaña** ni abras otra cosa: la pregunta se oculta, el reloj sigue y queda registrado. La cámara toma fotos.
- En las pruebas de código ves **algunos** casos de prueba, pero te califican con **otros ocultos** (casos borde). Que pase lo visible no basta.
- Muchas pruebas empiezan con **preguntas de práctica que no cuentan**: úsalas para conocer el editor.
- Al terminar todo, **responde el correo de Manuela** confirmando que completaste los pasos (lo pide el correo).

---

## Prueba 1 · Razonamiento abstracto (30 min)

- Usa la **checklist FORMA-CPR** en este orden: **F**orma · **O**rientación (gira o se refleja) · **R**elleno · **M**ovimiento · **A**umento (cantidad) · **C**ombinación (suma o XOR de figuras) · **P**roporción (tamaño) · **R**epetición (ciclo).
- Casi siempre hay **2 o 3 reglas a la vez**, cada una sobre un elemento distinto: analiza cada elemento por separado.
- **Mira primero las opciones:** lo que cambia entre ellas te dice qué regla buscar. Aísla un detalle (una flecha, un punto) y **descarta** las opciones que no lo cumplen.
- Matrices 3×3: revisa filas, luego columnas. Dominós: cada mitad va de 0 a 6 y es circular (después del 6 viene el 0).
- Lleva el ritmo: si en ~40 segundos no ves la regla, **elige tu mejor opción y sigue** (no hay vuelta atrás).
- **Haz el "Practica primero" del correo hoy:** es la mejor práctica posible, porque es la misma plataforma.

---

## Prueba 2a · Algoritmos de nivel básico (15 min)

**Cómo es:** te dan un enunciado y una plantilla con una función. La completas y se prueba con casos visibles y ocultos. Si te dejan elegir lenguaje, elige **Python**.

**Reglas de oro:**

1. **No cambies el nombre ni los parámetros** de la función de la plantilla.
2. **Devuelve** con `return`; no uses `print` ni `input()` salvo que el enunciado lo pida.
3. Antes de entregar, piensa en: **lista o texto vacío**, **un solo elemento**, **cero y negativos**, **mayúsculas y espacios**.

**Patrones que resuelven casi todo:**

```python
# Acumulador: sumar, contar o construir
def sum_digits(n):
    total = 0
    for d in str(abs(n)):
        total += int(d)
    return total

# Contar con diccionario
def char_count(s):
    counts = {}
    for c in s:
        counts[c] = counts.get(c, 0) + 1
    return counts

# Máximo sin max()
def biggest(nums):
    best = nums[0]
    for x in nums[1:]:
        if x > best:
            best = x
    return best

# Palíndromo ignorando mayúsculas y espacios
def is_palindrome(s):
    clean = "".join(c.lower() for c in s if c.isalnum())
    return clean == clean[::-1]

# Primo
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

# Fibonacci sin recursión
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

**Practica en el laboratorio Python** del [simulador](../simulator/README.md): `is_even`, `reverse_string`, `is_palindrome`, `count_vowels`, `fizzbuzz`, `sum_digits`, `max_without_builtin`, `is_prime`, `factorial`, `fibonacci`, `are_anagrams`, `word_frequency`, `valid_parentheses`. Meta: **cada uno en menos de 7 minutos**.

---

## Prueba 2b · SQLite: operaciones básicas (20 min)

**Cómo es:** una base de datos pequeña y un enunciado que pide **modificar la base y/o escribir una consulta**. Se califica con casos de prueba, incluidos casos borde. Es **SQLite**, el mismo motor del laboratorio del simulador.

### Consultar

```sql
SELECT col1, COUNT(*) AS total          -- 5. qué columnas
FROM tabla_a a                          -- 1. de dónde
JOIN tabla_b b ON b.a_id = a.id         --    (LEFT JOIN si deben salir también los que no tienen)
WHERE a.estado = 'activo'               -- 2. filtra FILAS
GROUP BY col1                           -- 3. agrupa
HAVING COUNT(*) > 1                     -- 4. filtra GRUPOS
ORDER BY total DESC                     -- 6. ordena
LIMIT 5;                                -- 7. cuántas filas
```

### Modificar (lo que más se olvida)

| Necesito… | SQLite |
|---|---|
| Crear una tabla | `CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price REAL CHECK (price > 0), email TEXT UNIQUE);` |
| Insertar una fila | `INSERT INTO t (name, price) VALUES ('A', 10.5);` (si omites `id`, SQLite lo asigna) |
| Insertar varias | `INSERT INTO t (name, price) VALUES ('A', 1), ('B', 2);` |
| Insertar desde una consulta | `INSERT INTO t2 (a, b) SELECT x, y FROM t1 WHERE …;` |
| Actualizar | `UPDATE t SET price = price * 1.1 WHERE category = 'X';` |
| Borrar | `DELETE FROM t WHERE status = 'cancelled';` |
| Agregar una columna | `ALTER TABLE t ADD COLUMN active INTEGER DEFAULT 1;` |
| Borrar una tabla | `DROP TABLE IF EXISTS t;` |
| Insertar o actualizar si ya existe | `INSERT INTO t (id, v) VALUES (1, 5) ON CONFLICT(id) DO UPDATE SET v = excluded.v;` |
| Crear una vista | `CREATE VIEW v AS SELECT …;` |

> **Peligro:** un `UPDATE` o un `DELETE` **sin `WHERE`** cambia o borra **todas** las filas. Escribe primero el `WHERE` y pruébalo con un `SELECT`.

### Detalles de SQLite

- Texto entre **comillas simples**: `'Bogotá'`. Concatenar: `nombre || ' ' || apellido`.
- Nulos: `IS NULL`, `IS NOT NULL`, `COALESCE(x, 0)` o `IFNULL(x, 0)`.
- Fechas: se guardan como texto `'2026-12-17'`. Año: `strftime('%Y', fecha)`; mes: `strftime('%Y-%m', fecha)`; hoy: `date('now')`.
- División: `5 / 2` da `2` (entera). Usa `5 * 1.0 / 2` o `CAST(5 AS REAL) / 2`. Redondear: `ROUND(x, 2)`.
- No hay tipo booleano: verdadero = `1`, falso = `0`.
- `LIKE` no distingue mayúsculas en letras ASCII: `LIKE 'a%'` también encuentra `'Ana'`.
- Las claves foráneas **no se validan** a menos que se active `PRAGMA foreign_keys = ON;`. Si borras pedidos, borra primero sus detalles.

### 7 ejercicios de práctica (base de la tienda)

Hazlos en el **Laboratorio SQL** del [simulador](../simulator/README.md), en el **editor libre**. Al terminar, pulsa **"Restaurar base"** para volver a los datos originales. Comprueba cada cambio con un `SELECT`.

1. Agrega el producto `'USB Hub'`, categoría `'Electronics'`, precio `25.0`, sin escribir el `product_id`.
2. Sube un 10 % el salario de los empleados del departamento `'Data'`.
3. A los clientes sin ciudad (`city` nula), ponles `'Unknown'`.
4. Elimina los pedidos cancelados (`status = 'cancelled'`) **y** sus líneas en `order_items`.
5. Agrega a `products` la columna `discontinued` (entero, por defecto 0) y marca con 1 los productos que **nunca** se han vendido.
6. Crea la tabla `customer_totals (customer_id INTEGER PRIMARY KEY, total REAL NOT NULL)` y llénala con lo que gastó cada cliente (`quantity * unit_price`).
7. Inserta en `customer_totals` el cliente 1 con total 0, pero si ya existe, **actualiza** su total.

<details>
<summary>Ver soluciones (probadas en SQLite)</summary>

```sql
-- 1
INSERT INTO products (name, category, price) VALUES ('USB Hub', 'Electronics', 25.0);

-- 2
UPDATE employees SET salary = salary * 1.10 WHERE department = 'Data';

-- 3
UPDATE customers SET city = 'Unknown' WHERE city IS NULL;

-- 4 (primero los hijos, después los padres)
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

Después, en el mismo laboratorio, haz los **ejercicios 1 a 16** (filtros, `GROUP BY`, `HAVING`, `JOIN`, clientes sin pedidos).

---

## Prueba 2c · Estructuras de datos: arreglos (35 min)

**Cómo es:** uno o dos problemas en los que recibes una **lista** y debes recorrerla y transformarla. Es la prueba más larga: tómate 3 minutos para entender el enunciado y probar a mano con un ejemplo antes de escribir.

### Caja de herramientas de listas en Python

| Necesito… | Código |
|---|---|
| Recorrer con índice | `for i, x in enumerate(nums):` |
| Recorrer dos listas a la vez | `for a, b in zip(xs, ys):` |
| Transformar o filtrar | `[x * 2 for x in nums if x > 0]` |
| Suma, mínimo, máximo, largo | `sum(nums)`, `min(nums)`, `max(nums)`, `len(nums)` |
| Ordenar sin modificar | `sorted(nums)` · al revés: `sorted(nums, reverse=True)` |
| Ordenar por una clave | `sorted(people, key=lambda p: p[1])` |
| Invertir | `nums[::-1]` |
| Primeros k / últimos k | `nums[:k]` / `nums[-k:]` |
| Rotar k a la derecha | `k %= len(nums)` y luego `nums[-k:] + nums[:-k]` |
| Quitar duplicados manteniendo el orden | `list(dict.fromkeys(nums))` |
| ¿Ya lo vi? (rápido) | `seen = set()` · `if x in seen:` · `seen.add(x)` |
| Contar | `from collections import Counter` · `Counter(nums).most_common(1)` |
| Aplanar una lista de listas | `[x for fila in matriz for x in fila]` |
| Transponer una matriz | `[list(col) for col in zip(*matriz)]` |
| Sumas acumuladas | `acc = 0` · `for x in nums: acc += x; out.append(acc)` |

### Patrones clásicos

```python
# Dos punteros: ¿hay un par que sume target en una lista ORDENADA?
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

# Diccionario: índices del par que suma target (lista sin ordenar)
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []

# Ventana deslizante: mayor suma de k elementos seguidos
def max_window(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]
        best = max(best, window)
    return best

# Mover los ceros al final conservando el orden
def move_zeros(nums):
    no_zeros = [x for x in nums if x != 0]
    return no_zeros + [0] * (len(nums) - len(no_zeros))
```

**Trampas:** `b = a` **no copia** la lista (usa `a.copy()`). `.sort()` devuelve `None`. No modifiques una lista mientras la recorres con `for`. `range(n)` va de 0 a n − 1. Si el enunciado dice **"in place"** (en el mismo arreglo), modifica `nums` y no crees otra lista.

**Practica en el laboratorio Python:** `remove_duplicates`, `second_largest`, `flatten`, `transpose`, `top_n`, `two_sum`, `missing_number`, `move_zeros`, `rotate_right`, `max_profit`, `merge_sorted`, `max_subarray_sum`. Meta: **cada uno en menos de 12 minutos**.

---

## Prueba 2d · AWS (10 min)

Opción múltiple sobre lo **básico**. Lo que más se pregunta:

| Tema | Lo que tienes que saber |
|---|---|
| **Nube** | Pagas por uso y sin comprar servidores. IaaS (EC2) · PaaS (Elastic Beanstalk) · SaaS (aplicación lista) |
| **Infraestructura global** | **Región** = zona geográfica con 2 o más **zonas de disponibilidad** (AZ, centros de datos separados). Varias AZ = **alta disponibilidad**. **Edge locations** = caché cerca del usuario (CloudFront) |
| **Cómputo** | **EC2** = máquinas virtuales · **Lambda** = código sin servidores, pagas por ejecución · **Auto Scaling** = agrega o quita instancias según la carga · **ELB** = reparte el tráfico entre instancias · **ECS/EKS** = contenedores |
| **Almacenamiento** | **S3** = objetos (archivos) en *buckets*, durabilidad de 11 nueves; clases: Standard → Standard-IA (poco acceso) → **Glacier** (archivo barato) · **EBS** = disco de una EC2 · **EFS** = disco compartido |
| **Bases de datos** | **RDS** = relacional administrada (MySQL, PostgreSQL…) · **Aurora** = relacional de AWS, más rápida · **DynamoDB** = NoSQL clave-valor, sin servidor · **Redshift** = data warehouse (analítica) · **ElastiCache** = caché en memoria |
| **Red** | **VPC** = tu red privada en AWS · subred pública (con salida a internet) y privada · **Security group** = firewall de la instancia (con estado) · **NACL** = firewall de la subred (sin estado) · **Route 53** = DNS · **CloudFront** = CDN |
| **Seguridad** | **IAM**: usuarios, grupos, **roles** (permisos temporales para servicios) y **políticas** (JSON). **Mínimo privilegio** y **MFA** en la cuenta raíz. **KMS** = llaves de cifrado |
| **Monitoreo** | **CloudWatch** = métricas, logs y alarmas · **CloudTrail** = quién hizo qué (auditoría de llamadas a la API) · **CloudFormation** = infraestructura como código |
| **Datos** | **Glue** = ETL · **Athena** = SQL sobre archivos en S3 · **Kinesis** = datos en tiempo real · **QuickSight** = dashboards · **EMR** = Spark/Hadoop |
| **Responsabilidad compartida** | AWS protege **la** nube (hardware, centros de datos). Tú proteges lo que pones **en** la nube (datos, usuarios, configuración, parches del sistema operativo de tus EC2) |
| **Precios** | **On-Demand** (sin compromiso) · **Reserved / Savings Plans** (compromiso de 1–3 años, más barato) · **Spot** (hasta 90 % más barato, AWS puede interrumpirlo) · **Free Tier** · Pricing Calculator / Cost Explorer / Budgets |
| **Well-Architected** | 6 pilares: excelencia operacional, seguridad, confiabilidad, eficiencia de rendimiento, optimización de costos, sostenibilidad |

Más detalle: [cheatsheet de AWS](../cheatsheets/aws-y-bases-de-datos.md) y [30 preguntas de AWS](../06-aws/preguntas.md) (hazlas si te sobra tiempo).

---

## Prueba 2e · Resolución de problemas (9 min)

Opción múltiple con situaciones cortas: interpretar información, encontrar la causa de un problema y elegir la mejor solución. Con 9 minutos, **el ritmo importa**.

- **Lee primero la pregunta** (la última oración) y después los datos: así sabes qué buscar.
- **Separa hechos de suposiciones:** elige la respuesta que se apoya en **los datos del enunciado**, no en lo que tú crees.
- **Causa raíz:** busca qué cambió justo antes de que apareciera el problema. Una correlación no prueba la causa.
- **Mejor solución:** la que ataca la causa (no el síntoma), con menos riesgo y costo, y que se puede medir.
- **Números:** porcentaje = parte / total × 100 · variación % = (nuevo − viejo) / viejo × 100 · promedio = suma / cantidad · regla de tres. Haz cuentas en papel si te dejan.
- **Tablas y gráficos:** mira primero los títulos, las unidades y los totales.
- **Lógica:** "si A entonces B" **no** significa "si B entonces A". "Todos los X son Y" no significa que todos los Y sean X.
- Si una pregunta se complica, **elige la más razonable y sigue**: no hay vuelta atrás.

---

## Mañana

- [ ] Desayuna. Repasa solo las chuletas de esta página (20 min).
- [ ] Computador cargado, internet estable, cámara probada, todo lo demás cerrado. Papel y lápiz a la mano por si están permitidos.
- [ ] Presenta las pruebas en un lugar tranquilo. Entre pruebas: agua y un minuto para respirar.
- [ ] En el código: primero que **funcione** con los casos visibles, después los casos borde, y **entrega antes** de que se acabe el tiempo.
- [ ] Al terminar, **responde el correo** confirmando que completaste los pasos.

**¡Tú puedes!**
