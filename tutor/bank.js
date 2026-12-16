// Banco de preguntas y mini-lecciones del simulacro con tutor.
// MC: {g, q, c?, o, a, e}  ·  Tarea: {g, kind:'py'|'sql', q, start, sol, tests|check}
var LESSONS = {
  // ---------- Algoritmos ----------
  "a-mod": { t: "División entera // y módulo %", b: "<code>//</code> da el cociente sin decimales y <code>%</code> el residuo. <code>17 // 5 = 3</code>, <code>17 % 5 = 2</code>.<br>Truco: <code>n % 2 == 0</code> → par. <code>n % 10</code> → último dígito. <code>n // 10</code> → quita el último dígito." },
  "a-loop": { t: "Bucles for y range", b: "<code>range(a, b)</code> va de <b>a</b> hasta <b>b-1</b> (el final NO entra). <code>range(5)</code> = 0,1,2,3,4. <code>range(1, 10, 3)</code> = 1,4,7.<br>Rastrea el bucle en una tablita: valor de la variable en cada vuelta." },
  "a-while": { t: "Bucle while", b: "Repite <b>mientras</b> la condición sea verdadera. Revisa la condición ANTES de cada vuelta. Si nada cambia la variable, el bucle es infinito.<br>Patrón: <code>while n > 0: ... n //= 10</code> recorre los dígitos." },
  "a-cond": { t: "Condicionales y lógica", b: "<code>if / elif / else</code>: entra SOLO al primer bloque verdadero.<br><code>and</code>: ambos verdaderos. <code>or</code>: basta uno. <code>not</code> invierte.<br>Como en Derecho: el primer supuesto de hecho que se cumple decide la consecuencia; los demás ya no se miran." },
  "a-func": { t: "Funciones y return", b: "<code>return</code> devuelve el valor y <b>termina</b> la función en ese momento. Sin <code>return</code>, la función devuelve <code>None</code>.<br><code>print</code> muestra; <code>return</code> entrega. No son lo mismo." },
  "a-str": { t: "Cadenas (strings)", b: "Se indexan como listas: <code>s[0]</code> primera letra, <code>s[-1]</code> última. <code>s[::-1]</code> invierte.<br><code>s.lower()</code>, <code>s.upper()</code>, <code>s.split()</code>, <code>len(s)</code>. Las cadenas NO se pueden modificar: cada método devuelve una nueva." },
  "a-rec": { t: "Recursión", b: "Una función que se llama a sí misma. Necesita un <b>caso base</b> (donde para) y un <b>paso</b> que se acerca al caso base.<br><code>f(3) = 3 * f(2) = 3 * 2 * f(1) = 6</code>. Resuélvela de abajo hacia arriba." },
  "a-big": { t: "Complejidad (Big-O)", b: "Cuenta cómo crece el trabajo con n.<br>O(1): acceso directo. O(log n): búsqueda binaria (parte a la mitad). O(n): un recorrido. O(n²): un bucle dentro de otro. O(n log n): buenos ordenamientos (merge sort)." },
  "a-dict": { t: "Diccionarios y conteo", b: "<code>d = {}</code> guarda pares clave→valor. Contar: <code>d[x] = d.get(x, 0) + 1</code>.<br>Buscar una clave en un diccionario es O(1) en promedio." },
  "a-sort": { t: "Ordenar y buscar", b: "Búsqueda lineal: revisa uno por uno, O(n). Búsqueda binaria: O(log n) pero la lista DEBE estar ordenada.<br>Burbuja: compara vecinos y los intercambia; O(n²)." },
  // ---------- Arreglos ----------
  "r-idx": { t: "Índices", b: "El primer elemento es el índice <b>0</b>. El último es <code>len(a)-1</code> o <code>a[-1]</code>.<br>Pedir un índice que no existe da <code>IndexError</code>." },
  "r-slice": { t: "Slicing a[i:j:k]", b: "<code>a[i:j]</code> toma desde i hasta j-1 (j NO entra). <code>a[:3]</code> los 3 primeros, <code>a[-2:]</code> los 2 últimos, <code>a[::-1]</code> al revés, <code>a[::2]</code> uno sí, uno no.<br>El slicing crea una lista NUEVA." },
  "r-mut": { t: "Métodos que modifican", b: "<code>append(x)</code> agrega x al final (uno). <code>extend(lst)</code> agrega cada elemento. <code>insert(i, x)</code> mete en la posición i. <code>pop()</code> saca y devuelve el último; <code>pop(i)</code> el de la posición i. <code>remove(x)</code> borra la primera aparición del VALOR x.<br>Estos métodos devuelven <code>None</code>." },
  "r-alias": { t: "Alias y copias", b: "<code>b = a</code> NO copia: son dos nombres para la misma lista. Si cambias b, cambia a.<br>Copia real: <code>b = a[:]</code>, <code>b = a.copy()</code> o <code>b = list(a)</code>." },
  "r-2d": { t: "Matrices (listas de listas)", b: "<code>m[fila][columna]</code>. <code>m[1][0]</code> es la fila 1, columna 0.<br><code>len(m)</code> = número de filas; <code>len(m[0])</code> = número de columnas." },
  "r-comp": { t: "Comprensión de listas", b: "<code>[x*2 for x in a if x > 0]</code> = \"para cada x de a que sea mayor que 0, pon x*2\".<br>Léela de izquierda a derecha: resultado ← recorrido ← filtro." },
  "r-cost": { t: "Costo de operaciones", b: "Leer <code>a[i]</code>: O(1). Agregar al final (append): O(1). Insertar o borrar al inicio: O(n), porque corre todos los demás. Buscar <code>x in a</code>: O(n). <code>sorted</code>: O(n log n)." },
  "r-pat": { t: "Patrones clásicos", b: "<b>Acumulador:</b> recorre y suma/cuenta. <b>Máximo:</b> guarda el mejor visto. <b>Dos punteros:</b> uno al inicio y otro al final (lista ordenada). <b>Ventana:</b> suma k seguidos y desliza (suma nueva = suma − sale + entra). <b>Conjunto visto:</b> para duplicados o pares que suman X." },
  // ---------- SQL ----------
  "s-select": { t: "SELECT básico", b: "Orden de escritura: <code>SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT</code>.<br>Truco para recordar: <b>S</b>i <b>F</b>ernando <b>W</b>ilches <b>G</b>ana, <b>H</b>ay <b>O</b>rden <b>L</b>egal.<br><code>ORDER BY x DESC</code> = de mayor a menor. <code>LIMIT 3</code> = solo 3 filas." },
  "s-agg": { t: "GROUP BY, agregados y HAVING", b: "<code>COUNT, SUM, AVG, MIN, MAX</code> resumen varias filas en una.<br><code>GROUP BY area</code> = un resultado por área.<br><b>WHERE</b> filtra filas ANTES de agrupar; <b>HAVING</b> filtra grupos DESPUÉS. Un agregado (COUNT…) nunca va en WHERE." },
  "s-join": { t: "JOIN", b: "<code>INNER JOIN</code>: solo filas que coinciden en ambas tablas.<br><code>LEFT JOIN</code>: todas las de la izquierda, y NULL donde no hay pareja.<br>\"Clientes sin pedidos\" = <code>LEFT JOIN pedidos … WHERE pedidos.id IS NULL</code>." },
  "s-null": { t: "NULL", b: "NULL = dato desconocido. Se pregunta con <code>IS NULL</code> / <code>IS NOT NULL</code>, nunca con <code>= NULL</code>.<br><code>COUNT(*)</code> cuenta filas; <code>COUNT(col)</code> ignora los NULL. <code>COALESCE(x, 0)</code> cambia NULL por 0." },
  "s-dml": { t: "INSERT, UPDATE, DELETE", b: "<code>INSERT INTO t (a, b) VALUES (1, 'x');</code><br><code>UPDATE t SET a = a * 1.1 WHERE …;</code><br><code>DELETE FROM t WHERE …;</code><br>¡Sin WHERE, UPDATE y DELETE afectan TODAS las filas!" },
  "s-ddl": { t: "CREATE y restricciones", b: "<code>CREATE TABLE t (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, email TEXT UNIQUE, edad INTEGER CHECK (edad >= 0));</code><br><code>ALTER TABLE t ADD COLUMN c TEXT;</code> · <code>DROP TABLE t;</code><br>PRIMARY KEY = identificador único de cada fila. FOREIGN KEY = apunta a la PK de otra tabla." },
  "s-lite": { t: "Detalles de SQLite", b: "<code>7/2 = 3</code> (entero ÷ entero = entero). Usa <code>7/2.0</code> o <code>7*1.0/2</code> para 3.5.<br><code>LIKE</code> no distingue mayúsculas en letras ASCII. <code>%</code> = cualquier texto, <code>_</code> = un carácter.<br>Fechas como texto 'AAAA-MM-DD': <code>strftime('%Y', fecha)</code> saca el año. Concatenar: <code>||</code>." },
  "s-sub": { t: "Subconsultas", b: "Una consulta dentro de otra: <code>WHERE salario > (SELECT AVG(salario) FROM empleados)</code>.<br><code>IN (SELECT …)</code> para \"está en la lista de…\"." },
  // ---------- AWS ----------
  "w-shared": { t: "Responsabilidad compartida", b: "AWS: seguridad <b>DE</b> la nube (hardware, edificios, red física, el software de servicios administrados).<br>Tú: seguridad <b>EN</b> la nube (tus datos, usuarios IAM, cifrado, configuración, el sistema operativo de tus EC2).<br>Como un arriendo: el dueño responde por la estructura; tú, por lo que metes y a quién le das llaves." },
  "w-compute": { t: "Cómputo", b: "<b>EC2</b>: servidores virtuales; tú administras el SO.<br><b>Lambda</b>: código sin servidores, pagas por ejecución (serverless).<br><b>Auto Scaling</b>: agrega/quita instancias según demanda. <b>Elastic Beanstalk</b>: subes tu app y AWS monta la infraestructura." },
  "w-storage": { t: "Almacenamiento", b: "<b>S3</b>: objetos (archivos, fotos, backups), durabilidad 11 nueves.<br><b>S3 Glacier</b>: archivo barato a largo plazo, recuperación lenta.<br><b>EBS</b>: disco de UNA instancia EC2. <b>EFS</b>: sistema de archivos compartido entre muchas EC2." },
  "w-db": { t: "Bases de datos", b: "<b>RDS</b>: SQL administrado (MySQL, PostgreSQL…). <b>Aurora</b>: SQL de AWS, más rápido.<br><b>DynamoDB</b>: NoSQL clave-valor, milisegundos, serverless.<br><b>Redshift</b>: data warehouse para análisis (BI)." },
  "w-iam": { t: "IAM (identidades)", b: "<b>Usuario</b>: una persona o app. <b>Grupo</b>: conjunto de usuarios con los mismos permisos. <b>Rol</b>: permisos temporales que asume un servicio o persona. <b>Política</b>: documento JSON con los permisos.<br>Buenas prácticas: mínimo privilegio, MFA, no usar la cuenta root en el día a día." },
  "w-global": { t: "Infraestructura global", b: "<b>Región</b>: zona geográfica (ej. us-east-1) con varias <b>Zonas de Disponibilidad</b> (AZ = uno o más centros de datos separados).<br>Varias AZ = alta disponibilidad. <b>Edge locations</b>: puntos cerca del usuario para CloudFront (caché)." },
  "w-price": { t: "Precios", b: "<b>On-Demand</b>: pagas por uso, sin compromiso. <b>Reserved / Savings Plans</b>: compromiso 1 o 3 años → hasta ~72% menos. <b>Spot</b>: capacidad sobrante hasta ~90% menos, pero AWS puede quitártela.<br><b>Budgets</b>: alertas de gasto. <b>Cost Explorer</b>: analizar gasto. <b>Pricing Calculator</b>: estimar antes." },
  "w-mon": { t: "Monitoreo y auditoría", b: "<b>CloudWatch</b>: métricas, logs y alarmas (¿cómo está funcionando?).<br><b>CloudTrail</b>: registro de QUIÉN hizo QUÉ llamada a la API (auditoría).<br><b>Trusted Advisor</b>: recomendaciones de costo, seguridad, rendimiento." },
  "w-net": { t: "Redes", b: "<b>VPC</b>: tu red privada en AWS. <b>Security Group</b>: firewall de la instancia (con estado). <b>NACL</b>: firewall de la subred.<br><b>ELB</b>: reparte tráfico entre instancias. <b>CloudFront</b>: CDN (contenido cerca del usuario). <b>Route 53</b>: DNS." },
  "w-ai": { t: "IA y otros servicios", b: "<b>SageMaker</b>: construir, entrenar y desplegar modelos de ML. <b>Bedrock</b>: modelos de IA generativa listos. <b>Rekognition</b>: imágenes. <b>Comprehend</b>: texto. <b>Polly</b>: texto a voz. <b>Lex</b>: chatbots.<br><b>SNS</b>: notificaciones (pub/sub). <b>SQS</b>: cola de mensajes." },
  // ---------- Resolución de problemas ----------
  "p-pct": { t: "Porcentajes", b: "Descuento de 25% → multiplica por 0,75. Aumento de 10% → multiplica por 1,10.<br>Descuentos seguidos NO se suman: 20% y luego 10% = ×0,8×0,9 = ×0,72 (28%, no 30%)." },
  "p-time": { t: "Horas y tiempos", b: "Suma primero los minutos; si pasa de 60, resta 60 y suma 1 hora.<br>8:45 + 2 h 50 min → 10:45 + 50 min → 11:35." },
  "p-rate": { t: "Trabajo conjunto", b: "Suma lo que cada uno hace POR HORA. A tarda 6 h → 1/6 por hora; B tarda 3 h → 1/3. Juntos: 1/6 + 1/3 = 1/2 → tardan 2 h." },
  "p-prop": { t: "Regla de tres", b: "Si 3 cuadernos cuestan 12.000, 5 cuestan 12.000 ÷ 3 × 5 = 20.000.<br>Inversa (más obreros, menos días): 4 obreros en 6 días → 8 obreros en 6×4÷8 = 3 días." },
  "p-avg": { t: "Promedios", b: "Promedio = suma ÷ cantidad. Si necesitas un promedio P en n notas: la suma total debe ser P×n; la nota que falta = P×n − suma actual." },
  "p-logic": { t: "Lógica (silogismos)", b: "\"Todos los A son B\" no dice nada de los C. \"Algunos B son C\" puede referirse a B que NO son A.<br>Dibuja círculos (diagrama de Venn) y busca un caso que rompa la conclusión. Si existe ese caso, la conclusión NO es segura. Como en Derecho: la conclusión debe seguirse necesariamente de las premisas." },
  "p-order": { t: "Ordenar personas o cosas", b: "Escribe una fila con posiciones y coloca primero los datos fijos (\"Ana es la primera\"). Luego los relativos (\"Beto está justo detrás de Carla\"). Prueba las pocas opciones que quedan." },
  "p-speed": { t: "Velocidad, distancia, tiempo", b: "distancia = velocidad × tiempo. 60 km/h durante 2,5 h = 150 km.<br>Tiempo = distancia ÷ velocidad. Cuidado con minutos: 30 min = 0,5 h." },
  // ---------- Razonamiento abstracto ----------
  "x-rot": { t: "Rotación", b: "Mira hacia dónde apunta la figura en cada paso y calcula cuántos grados gira (45°, 90°, 180°) y en qué sentido (horario o antihorario). Sigue el mismo giro un paso más." },
  "x-dots": { t: "Conteo", b: "Cuenta los elementos (puntos, lados, líneas) de cada figura y mira cómo cambian: +1, −1, +2… o se alternan." },
  "x-fill": { t: "Relleno que alterna", b: "Relleno / vacío / relleno… Si alterna, en la siguiente posición toca lo contrario de la última." },
  "x-corner": { t: "Posición que se mueve", b: "Un elemento pequeño recorre las esquinas (o lados) siempre en el mismo sentido. Ubica dónde está en la última figura y avanza un paso." },
  "x-shape": { t: "Ciclo de formas", b: "Las formas se repiten en el mismo orden (por ejemplo, círculo → cuadrado → triángulo → círculo…). Encuentra el ciclo y continúalo." },
  "x-num": { t: "Series numéricas", b: "Saca las diferencias entre números seguidos. Si las diferencias cambian, saca las diferencias de las diferencias. Revisa también ×2, ×3, cuadrados (1,4,9,16) y dos series intercaladas (posiciones pares e impares)." },
  "x-let": { t: "Series de letras", b: "Convierte letras en números (A=1, B=2, C=3…) y resuelve como serie numérica. Ojo: aquí usamos el alfabeto de 26 letras, sin Ñ." }
};

var BANK = {
  algo: [
    { g: "a-mod", q: "¿Qué imprime?", c: "print(17 // 5, 17 % 5)", o: ["3 2", "3.4 2", "2 3", "3 0"], a: 0, e: "17 // 5 es el cociente entero (3) y 17 % 5 es el residuo (2), porque 5×3 = 15 y sobran 2." },
    { g: "a-mod", q: "¿Qué imprime?", c: "n = 4725\nprint(n % 10, n // 10)", o: ["5 472", "4 725", "5 47", "2 472"], a: 0, e: "n % 10 da el último dígito (5) y n // 10 quita el último dígito (472)." },
    { g: "a-mod", q: "¿Cuál condición es verdadera exactamente cuando n es impar?", o: ["n % 2 == 1", "n // 2 == 1", "n % 2 == 0", "n / 2 == 1"], a: 0, e: "Un número impar deja residuo 1 al dividir por 2." },
    { g: "a-loop", q: "¿Qué imprime?", c: "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)", o: ["10", "15", "4", "6"], a: 0, e: "range(1, 5) es 1, 2, 3, 4 (el 5 no entra). 1+2+3+4 = 10." },
    { g: "a-loop", q: "¿Qué imprime?", c: "nums = [4, 1, 7, 3]\ntotal = 0\nfor n in nums:\n    if n % 2 == 1:\n        total += n\nprint(total)", o: ["11", "15", "4", "8"], a: 0, e: "Solo suma los impares: 1 + 7 + 3 = 11. El 4 es par y se salta." },
    { g: "a-loop", q: "¿Cuántas veces se imprime \"hola\"?", c: "for i in range(2, 11, 3):\n    print(\"hola\")", o: ["3", "4", "9", "2"], a: 0, e: "range(2, 11, 3) produce 2, 5, 8. El siguiente sería 11, que ya no entra. Son 3 vueltas." },
    { g: "a-loop", q: "¿Qué imprime?", c: "c = 0\nfor i in range(3):\n    for j in range(4):\n        c += 1\nprint(c)", o: ["12", "7", "4", "3"], a: 0, e: "Un bucle dentro de otro: 3 vueltas × 4 vueltas = 12." },
    { g: "a-while", q: "¿Qué imprime?", c: "n = 365\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)", o: ["14", "365", "3", "13"], a: 0, e: "Suma los dígitos: 5 + 6 + 3 = 14. Cada vuelta toma el último dígito y lo quita." },
    { g: "a-while", q: "¿Qué imprime?", c: "x = 1\nwhile x < 50:\n    x *= 3\nprint(x)", o: ["81", "27", "50", "243"], a: 0, e: "x vale 1 → 3 → 9 → 27 → 81. Con 81 la condición x < 50 es falsa y para. Imprime 81." },
    { g: "a-cond", q: "¿Qué imprime?", c: "nota = 75\nif nota >= 90:\n    print(\"A\")\nelif nota >= 70:\n    print(\"B\")\nelif nota >= 50:\n    print(\"C\")\nelse:\n    print(\"D\")", o: ["B", "C", "B y C", "A"], a: 0, e: "Entra solo al PRIMER bloque verdadero: 75 >= 70, imprime B y ya no revisa los demás." },
    { g: "a-cond", q: "Si a = 5 y b = 0, ¿qué vale la expresión?", c: "a > 3 and not b > 1", o: ["True", "False", "Error", "None"], a: 0, e: "a > 3 es True. b > 1 es False, y not False es True. True and True = True." },
    { g: "a-cond", q: "¿Qué imprime?", c: "x = 7\nif x > 5 or x / 0 == 1:\n    print(\"ok\")\nelse:\n    print(\"no\")", o: ["ok", "no", "ZeroDivisionError", "Nada"], a: 0, e: "Con or, si la primera parte es True Python ya no evalúa la segunda (cortocircuito). Por eso no ocurre la división por cero." },
    { g: "a-func", q: "¿Qué imprime?", c: "def f(x):\n    if x > 0:\n        return \"pos\"\n    return \"no pos\"\n\nprint(f(3), f(-1))", o: ["pos no pos", "pos pos", "no pos no pos", "pos None"], a: 0, e: "Con 3, el return \"pos\" termina la función. Con -1 no entra al if y llega al segundo return." },
    { g: "a-func", q: "¿Qué imprime?", c: "def doble(x):\n    x * 2\n\nprint(doble(4))", o: ["None", "8", "4", "Error"], a: 0, e: "La función calcula x * 2 pero no tiene return. Una función sin return devuelve None." },
    { g: "a-func", q: "¿Qué imprime?", c: "def buscar(lista, x):\n    for i in range(len(lista)):\n        if lista[i] == x:\n            return i\n    return -1\n\nprint(buscar([5, 8, 8, 2], 8))", o: ["1", "2", "-1", "[1, 2]"], a: 0, e: "Devuelve el índice de la PRIMERA aparición: el 8 aparece primero en el índice 1, y el return termina ahí." },
    { g: "a-str", q: "¿Qué imprime?", c: "s = \"Python\"\nprint(s[0], s[-1], len(s))", o: ["P n 6", "P n 5", "y n 6", "P o 6"], a: 0, e: "s[0] es la primera letra (P), s[-1] la última (n) y la palabra tiene 6 letras." },
    { g: "a-str", q: "¿Qué imprime?", c: "s = \"Reconocer\"\nprint(s.lower() == s.lower()[::-1])", o: ["True", "False", "reconocer", "Error"], a: 0, e: "En minúsculas \"reconocer\" se lee igual al revés: es un palíndromo, así que la comparación es True." },
    { g: "a-str", q: "¿Qué imprime?", c: "frase = \"el que madruga\"\nprint(len(frase.split()))", o: ["3", "14", "12", "1"], a: 0, e: "split() parte por espacios: [\"el\", \"que\", \"madruga\"], que son 3 palabras." },
    { g: "a-rec", q: "¿Qué imprime?", c: "def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(4))", o: ["10", "4", "24", "0"], a: 0, e: "f(4) = 4 + f(3) = 4 + 3 + f(2) = 4 + 3 + 2 + 1 + f(0) = 10." },
    { g: "a-rec", q: "¿Qué pasa si a una función recursiva le falta el caso base?", o: ["Se llama sin parar hasta dar error (RecursionError)", "Devuelve 0", "Devuelve None", "Python lo agrega solo"], a: 0, e: "Sin caso base nunca se detiene y Python corta con RecursionError (desbordamiento de pila)." },
    { g: "a-big", q: "¿Cuál es la complejidad de recorrer una lista de n elementos una sola vez?", o: ["O(n)", "O(1)", "O(n²)", "O(log n)"], a: 0, e: "Un recorrido toca cada elemento una vez: el trabajo crece igual que n." },
    { g: "a-big", q: "Un bucle que recorre la lista y, dentro, otro bucle que también la recorre completa, es:", o: ["O(n²)", "O(n)", "O(2n)", "O(log n)"], a: 0, e: "n vueltas por cada una de n vueltas = n × n = n²." },
    { g: "a-big", q: "¿Qué algoritmo tiene complejidad O(log n)?", o: ["Búsqueda binaria en una lista ordenada", "Búsqueda lineal", "Ordenamiento burbuja", "Sumar todos los elementos"], a: 0, e: "La búsqueda binaria descarta la mitad en cada paso: 1000 → 500 → 250… unos 10 pasos." },
    { g: "a-dict", q: "¿Qué imprime?", c: "d = {}\nfor letra in \"banana\":\n    d[letra] = d.get(letra, 0) + 1\nprint(d[\"a\"], d[\"n\"])", o: ["3 2", "2 3", "1 1", "3 3"], a: 0, e: "Cuenta cuántas veces aparece cada letra: b=1, a=3, n=2." },
    { g: "a-dict", q: "¿Qué imprime?", c: "precios = {\"pan\": 2000, \"leche\": 4500}\nprecios[\"pan\"] = 2500\nprint(len(precios), precios[\"pan\"])", o: ["2 2500", "3 2500", "2 2000", "3 2000"], a: 0, e: "Asignar a una clave que ya existe la reemplaza, no crea otra. Siguen 2 claves y pan vale 2500." },
    { g: "a-sort", q: "¿Qué condición necesita la búsqueda binaria?", o: ["Que la lista esté ordenada", "Que la lista no tenga repetidos", "Que la lista tenga tamaño par", "Que los elementos sean texto"], a: 0, e: "La búsqueda binaria compara con el del medio y descarta una mitad. Solo funciona si está ordenada." },
    { g: "a-sort", q: "¿Qué imprime?", c: "a = [3, 1, 2]\nfor i in range(len(a) - 1):\n    if a[i] > a[i + 1]:\n        a[i], a[i + 1] = a[i + 1], a[i]\nprint(a)", o: ["[1, 2, 3]", "[1, 3, 2]", "[3, 1, 2]", "[2, 1, 3]"], a: 0, e: "Una pasada de burbuja: 3>1 se intercambian → [1,3,2]; 3>2 se intercambian → [1,2,3]." },
    { g: "a-mod", kind: "py", q: "Escribe <code>suma_digitos(n)</code> que devuelva la suma de los dígitos de un entero n ≥ 0.<br>Ejemplo: <code>suma_digitos(4725)</code> → <code>18</code>.", start: "def suma_digitos(n):\n    # tu código aquí\n    pass\n", sol: "def suma_digitos(n):\n    s = 0\n    while n > 0:\n        s += n % 10\n        n //= 10\n    return s\n", tests: [["suma_digitos(4725)", "18"], ["suma_digitos(0)", "0"], ["suma_digitos(9)", "9"], ["suma_digitos(1001)", "2"], ["suma_digitos(99999)", "45"]] },
    { g: "a-str", kind: "py", q: "Escribe <code>es_palindromo(s)</code> que devuelva <code>True</code> si el texto se lee igual al derecho y al revés, sin importar mayúsculas ni espacios.<br>Ejemplo: <code>es_palindromo(\"Anita lava la tina\")</code> → <code>True</code>.", start: "def es_palindromo(s):\n    # tu código aquí\n    pass\n", sol: "def es_palindromo(s):\n    t = s.lower().replace(\" \", \"\")\n    return t == t[::-1]\n", tests: [["es_palindromo(\"Anita lava la tina\")", "True"], ["es_palindromo(\"hola\")", "False"], ["es_palindromo(\"a\")", "True"], ["es_palindromo(\"Oso\")", "True"], ["es_palindromo(\"ab ba x\")", "False"]] },
    { g: "a-str", kind: "py", q: "Escribe <code>contar_vocales(s)</code> que devuelva cuántas vocales (a, e, i, o, u, en mayúscula o minúscula) tiene el texto.<br>Ejemplo: <code>contar_vocales(\"Hola Mundo\")</code> → <code>4</code>.", start: "def contar_vocales(s):\n    # tu código aquí\n    pass\n", sol: "def contar_vocales(s):\n    c = 0\n    for ch in s.lower():\n        if ch in \"aeiou\":\n            c += 1\n    return c\n", tests: [["contar_vocales(\"Hola Mundo\")", "4"], ["contar_vocales(\"\")", "0"], ["contar_vocales(\"xyz\")", "0"], ["contar_vocales(\"AEIOU aeiou\")", "10"]] },
    { g: "a-loop", kind: "py", q: "Escribe <code>es_primo(n)</code> que devuelva <code>True</code> si n es primo (solo divisible por 1 y por sí mismo). Recuerda: 1 NO es primo.<br>Ejemplo: <code>es_primo(7)</code> → <code>True</code>.", start: "def es_primo(n):\n    # tu código aquí\n    pass\n", sol: "def es_primo(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i += 1\n    return True\n", tests: [["es_primo(7)", "True"], ["es_primo(1)", "False"], ["es_primo(2)", "True"], ["es_primo(9)", "False"], ["es_primo(97)", "True"], ["es_primo(0)", "False"]] }
  ],
  arr: [
    { g: "r-idx", q: "¿Qué imprime?", c: "a = [10, 20, 30, 40]\nprint(a[-1], a[1:3])", o: ["40 [20, 30]", "10 [20, 30, 40]", "40 [10, 20]", "30 [20, 30]"], a: 0, e: "a[-1] es el último (40). a[1:3] va del índice 1 al 2 (el 3 no entra): [20, 30]." },
    { g: "r-idx", q: "¿Qué pasa al ejecutar esto?", c: "a = [1, 2, 3]\nprint(a[3])", o: ["IndexError", "Imprime 3", "Imprime None", "Imprime 1"], a: 0, e: "Los índices válidos son 0, 1 y 2. El índice 3 no existe: IndexError." },
    { g: "r-idx", q: "¿Qué imprime?", c: "a = [7, 3, 9, 1]\nprint(a[len(a) - 2])", o: ["9", "1", "3", "Error"], a: 0, e: "len(a) es 4, así que a[4 - 2] = a[2] = 9." },
    { g: "r-slice", q: "¿Qué imprime?", c: "a = [1, 2, 3, 4, 5, 6]\nprint(a[::2], a[::-1][:2])", o: ["[1, 3, 5] [6, 5]", "[2, 4, 6] [6, 5]", "[1, 3, 5] [1, 2]", "[1, 2] [6, 5]"], a: 0, e: "a[::2] toma uno sí, uno no desde el inicio. a[::-1] la invierte y [:2] toma los 2 primeros de la invertida." },
    { g: "r-slice", q: "¿Qué imprime?", c: "a = [5, 6, 7, 8, 9]\nprint(a[-3:])", o: ["[7, 8, 9]", "[5, 6, 7]", "[9, 8, 7]", "[8, 9]"], a: 0, e: "a[-3:] son los 3 últimos elementos." },
    { g: "r-mut", q: "¿Qué imprime?", c: "a = [1, 2]\na.append([3, 4])\nprint(len(a))", o: ["3", "4", "2", "Error"], a: 0, e: "append agrega UN elemento: la lista [3, 4] entera queda como un solo elemento. a = [1, 2, [3, 4]], largo 3." },
    { g: "r-mut", q: "¿Qué imprime?", c: "a = [1, 2]\na.extend([3, 4])\nprint(a)", o: ["[1, 2, 3, 4]", "[1, 2, [3, 4]]", "[3, 4, 1, 2]", "None"], a: 0, e: "extend agrega cada elemento por separado." },
    { g: "r-mut", q: "¿Qué imprime?", c: "a = [4, 7, 4, 9]\na.remove(4)\nx = a.pop()\nprint(a, x)", o: ["[7, 4] 9", "[7, 9] 4", "[7, 4, 9] 9", "[4, 7] 9"], a: 0, e: "remove(4) quita solo el PRIMER 4 → [7, 4, 9]. pop() saca y devuelve el último (9) → [7, 4]." },
    { g: "r-mut", q: "¿Qué imprime?", c: "a = [3, 1, 2]\nb = a.sort()\nprint(b)", o: ["None", "[1, 2, 3]", "[3, 1, 2]", "Error"], a: 0, e: "sort() ordena la lista en su lugar y devuelve None. Para obtener una lista nueva ordenada se usa sorted(a)." },
    { g: "r-mut", q: "¿Qué imprime?", c: "a = [10, 20, 30]\na.insert(1, 15)\nprint(a)", o: ["[10, 15, 20, 30]", "[15, 10, 20, 30]", "[10, 20, 15, 30]", "[10, 1, 20, 30]"], a: 0, e: "insert(1, 15) mete el 15 en la posición 1 y corre los demás a la derecha." },
    { g: "r-alias", q: "¿Qué imprime?", c: "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)", o: ["[1, 2, 3, 4]", "[1, 2, 3]", "[4]", "Error"], a: 0, e: "b = a no copia: a y b son la MISMA lista. Lo que se agrega por b también aparece en a." },
    { g: "r-alias", q: "¿Qué imprime?", c: "a = [1, 2, 3]\nb = a[:]\nb[0] = 99\nprint(a[0], b[0])", o: ["1 99", "99 99", "1 1", "99 1"], a: 0, e: "a[:] crea una copia. Cambiar b no afecta a a." },
    { g: "r-2d", q: "¿Qué imprime?", c: "m = [[1, 2, 3],\n     [4, 5, 6]]\nprint(m[1][2], len(m), len(m[0]))", o: ["6 2 3", "5 2 3", "6 3 2", "2 2 3"], a: 0, e: "m[1][2] es fila 1, columna 2 → 6. Hay 2 filas y 3 columnas." },
    { g: "r-2d", q: "¿Qué imprime?", c: "m = [[1, 2], [3, 4], [5, 6]]\ns = 0\nfor fila in m:\n    s += fila[0]\nprint(s)", o: ["9", "12", "21", "3"], a: 0, e: "Suma la primera columna de cada fila: 1 + 3 + 5 = 9." },
    { g: "r-comp", q: "¿Qué imprime?", c: "a = [3, -1, 4, -2, 5]\nprint([x * 2 for x in a if x > 0])", o: ["[6, 8, 10]", "[6, -2, 8, -4, 10]", "[3, 4, 5]", "[-2, -4]"], a: 0, e: "Toma solo los positivos (3, 4, 5) y los multiplica por 2." },
    { g: "r-comp", q: "¿Qué imprime?", c: "print(sum([n for n in range(10) if n % 3 == 0]))", o: ["18", "9", "12", "45"], a: 0, e: "Los múltiplos de 3 entre 0 y 9 son 0, 3, 6, 9. Suman 18." },
    { g: "r-cost", q: "¿Qué operación es O(1) en una lista de Python?", o: ["Leer a[i]", "Buscar x con x in a", "Insertar al inicio con insert(0, x)", "Ordenar con sorted"], a: 0, e: "Leer por índice es acceso directo. Buscar recorre la lista (O(n)), insertar al inicio corre todos los elementos (O(n)) y ordenar es O(n log n)." },
    { g: "r-cost", q: "¿Por qué insertar al INICIO de una lista grande es lento?", o: ["Porque hay que correr todos los demás elementos una posición", "Porque Python tiene que ordenar la lista", "Porque crea una copia de la lista", "No es lento, es O(1)"], a: 0, e: "Para hacer espacio en la posición 0, cada elemento se mueve una casilla: O(n)." },
    { g: "r-pat", q: "Quieres saber si una lista tiene dos números que suman X, en O(n). ¿Qué usas?", o: ["Un conjunto con los números ya vistos", "Dos bucles anidados", "Ordenar con burbuja", "Una recursión"], a: 0, e: "Recorres una vez; para cada n preguntas si X − n ya está en el conjunto (O(1)). Dos bucles anidados funcionan pero son O(n²)." },
    { g: "r-pat", q: "¿Qué imprime?", c: "a = [2, 7, 1, 8, 3]\nmejor = a[0]\nfor x in a:\n    if x > mejor:\n        mejor = x\nprint(mejor)", o: ["8", "2", "3", "7"], a: 0, e: "Patrón del máximo: guarda el mayor visto. Termina en 8." },
    { g: "r-pat", q: "¿Qué imprime? (ventana de tamaño 2)", c: "a = [1, 3, 2, 6, 1]\nmejor = 0\nfor i in range(len(a) - 1):\n    mejor = max(mejor, a[i] + a[i + 1])\nprint(mejor)", o: ["8", "9", "7", "13"], a: 0, e: "Sumas de vecinos: 4, 5, 8, 7. La mayor es 8 (2 + 6)." },
    { g: "r-pat", kind: "py", q: "Escribe <code>segundo_mayor(lista)</code> que devuelva el segundo valor más grande DISTINTO. La lista tiene al menos 2 valores distintos.<br>Ejemplo: <code>segundo_mayor([4, 9, 9, 2])</code> → <code>4</code>.", start: "def segundo_mayor(lista):\n    # tu código aquí\n    pass\n", sol: "def segundo_mayor(lista):\n    unicos = sorted(set(lista))\n    return unicos[-2]\n", tests: [["segundo_mayor([4, 9, 9, 2])", "4"], ["segundo_mayor([1, 2])", "1"], ["segundo_mayor([5, 5, 3, 1])", "3"], ["segundo_mayor([-1, -5, -3])", "-3"], ["segundo_mayor([10, 20, 30, 30, 20])", "20"]] },
    { g: "r-pat", kind: "py", q: "Escribe <code>mover_ceros(lista)</code> que devuelva una lista nueva con todos los ceros al final, manteniendo el orden de los demás.<br>Ejemplo: <code>mover_ceros([0, 1, 0, 3, 12])</code> → <code>[1, 3, 12, 0, 0]</code>.", start: "def mover_ceros(lista):\n    # tu código aquí\n    pass\n", sol: "def mover_ceros(lista):\n    sin = [x for x in lista if x != 0]\n    return sin + [0] * (len(lista) - len(sin))\n", tests: [["mover_ceros([0, 1, 0, 3, 12])", "[1, 3, 12, 0, 0]"], ["mover_ceros([])", "[]"], ["mover_ceros([0, 0])", "[0, 0]"], ["mover_ceros([5, 4])", "[5, 4]"], ["mover_ceros([0, 2, 0, 0, 7, 1])", "[2, 7, 1, 0, 0, 0]"]] },
    { g: "r-pat", kind: "py", q: "Escribe <code>max_ventana(lista, k)</code> que devuelva la mayor suma de k elementos SEGUIDOS. Siempre hay al menos k elementos.<br>Ejemplo: <code>max_ventana([1, 3, 2, 6, 1], 2)</code> → <code>8</code>.", start: "def max_ventana(lista, k):\n    # tu código aquí\n    pass\n", sol: "def max_ventana(lista, k):\n    s = sum(lista[:k])\n    mejor = s\n    for i in range(k, len(lista)):\n        s += lista[i] - lista[i - k]\n        mejor = max(mejor, s)\n    return mejor\n", tests: [["max_ventana([1, 3, 2, 6, 1], 2)", "8"], ["max_ventana([5], 1)", "5"], ["max_ventana([1, 2, 3], 3)", "6"], ["max_ventana([-2, -1, -3], 2)", "-3"], ["max_ventana([4, 1, 1, 1, 5, 5], 3)", "11"]] },
    { g: "r-pat", kind: "py", q: "Escribe <code>sin_duplicados(lista)</code> que devuelva una lista nueva sin repetidos, conservando el orden de la primera aparición.<br>Ejemplo: <code>sin_duplicados([3, 1, 3, 2, 1])</code> → <code>[3, 1, 2]</code>.", start: "def sin_duplicados(lista):\n    # tu código aquí\n    pass\n", sol: "def sin_duplicados(lista):\n    vistos = set()\n    res = []\n    for x in lista:\n        if x not in vistos:\n            vistos.add(x)\n            res.append(x)\n    return res\n", tests: [["sin_duplicados([3, 1, 3, 2, 1])", "[3, 1, 2]"], ["sin_duplicados([])", "[]"], ["sin_duplicados([7, 7, 7])", "[7]"], ["sin_duplicados([1, 2, 3])", "[1, 2, 3]"]] },
    { g: "r-pat", kind: "py", q: "Escribe <code>hay_par(lista, objetivo)</code> que devuelva <code>True</code> si dos elementos en posiciones distintas suman el objetivo.<br>Ejemplo: <code>hay_par([2, 7, 11, 15], 9)</code> → <code>True</code>.", start: "def hay_par(lista, objetivo):\n    # tu código aquí\n    pass\n", sol: "def hay_par(lista, objetivo):\n    vistos = set()\n    for x in lista:\n        if objetivo - x in vistos:\n            return True\n        vistos.add(x)\n    return False\n", tests: [["hay_par([2, 7, 11, 15], 9)", "True"], ["hay_par([1, 2, 3], 7)", "False"], ["hay_par([5], 10)", "False"], ["hay_par([5, 5], 10)", "True"], ["hay_par([], 0)", "False"], ["hay_par([-3, 4, 1], 1)", "True"]] },
    { g: "r-slice", kind: "py", q: "Escribe <code>rotar(lista, k)</code> que devuelva la lista rotada k posiciones a la DERECHA (los últimos pasan al inicio). k puede ser mayor que el largo.<br>Ejemplo: <code>rotar([1, 2, 3, 4, 5], 2)</code> → <code>[4, 5, 1, 2, 3]</code>.", start: "def rotar(lista, k):\n    # tu código aquí\n    pass\n", sol: "def rotar(lista, k):\n    if not lista:\n        return []\n    k = k % len(lista)\n    return lista[-k:] + lista[:-k] if k else lista[:]\n", tests: [["rotar([1, 2, 3, 4, 5], 2)", "[4, 5, 1, 2, 3]"], ["rotar([1, 2, 3], 0)", "[1, 2, 3]"], ["rotar([1, 2, 3], 4)", "[3, 1, 2]"], ["rotar([], 3)", "[]"], ["rotar([9], 5)", "[9]"]] }
  ],
  sql: [
    { g: "s-agg", q: "¿Qué consulta cuenta los empleados por área y muestra solo las áreas con más de 3?", o: ["SELECT area, COUNT(*) FROM empleados GROUP BY area HAVING COUNT(*) > 3;", "SELECT area, COUNT(*) FROM empleados WHERE COUNT(*) > 3 GROUP BY area;", "SELECT area, COUNT(*) FROM empleados HAVING COUNT(*) > 3;", "SELECT COUNT(area) FROM empleados GROUP BY COUNT(*) > 3;"], a: 0, e: "Para filtrar GRUPOS se usa HAVING, después de GROUP BY. Un agregado como COUNT(*) nunca va en WHERE." },
    { g: "s-agg", q: "¿Qué diferencia hay entre WHERE y HAVING?", o: ["WHERE filtra filas antes de agrupar; HAVING filtra grupos después", "Son lo mismo", "HAVING filtra filas; WHERE filtra grupos", "HAVING solo sirve con JOIN"], a: 0, e: "WHERE trabaja fila por fila antes del GROUP BY. HAVING trabaja sobre los grupos ya formados." },
    { g: "s-agg", q: "¿Qué devuelve <code>SELECT AVG(salario) FROM empleados WHERE area = 'Ventas';</code>?", o: ["Una sola fila con el salario promedio de Ventas", "Una fila por empleado de Ventas", "El salario más alto de Ventas", "Error, falta GROUP BY"], a: 0, e: "Un agregado sin GROUP BY resume todas las filas filtradas en UNA fila." },
    { g: "s-select", q: "¿Qué consulta trae el nombre y salario de los 3 empleados que más ganan?", o: ["SELECT nombre, salario FROM empleados ORDER BY salario DESC LIMIT 3;", "SELECT nombre, salario FROM empleados ORDER BY salario LIMIT 3;", "SELECT TOP 3 nombre, salario FROM empleados;", "SELECT nombre, MAX(salario) FROM empleados LIMIT 3;"], a: 0, e: "DESC ordena de mayor a menor y LIMIT 3 deja 3 filas. TOP es de SQL Server, no de SQLite." },
    { g: "s-select", q: "¿En qué orden se ESCRIBEN las cláusulas?", o: ["SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT", "SELECT, WHERE, FROM, ORDER BY, GROUP BY", "FROM, SELECT, WHERE, HAVING, GROUP BY", "SELECT, FROM, GROUP BY, WHERE, ORDER BY"], a: 0, e: "Recuerda: Si Fernando Wilches Gana, Hay Orden Legal." },
    { g: "s-select", q: "¿Qué hace <code>SELECT DISTINCT ciudad FROM clientes;</code>?", o: ["Muestra cada ciudad una sola vez", "Cuenta las ciudades", "Muestra las ciudades ordenadas", "Borra las ciudades repetidas de la tabla"], a: 0, e: "DISTINCT quita repetidos del RESULTADO. No cambia la tabla." },
    { g: "s-select", q: "¿Cuál encuentra los clientes cuyo nombre empieza por \"Ma\"?", o: ["WHERE nombre LIKE 'Ma%'", "WHERE nombre LIKE '%Ma'", "WHERE nombre = 'Ma*'", "WHERE nombre LIKE 'Ma_'"], a: 0, e: "% significa \"cualquier texto\". 'Ma%' = empieza por Ma. '%Ma' terminaría en Ma. '_' es un solo carácter." },
    { g: "s-select", q: "¿Cuál trae los productos con precio entre 10.000 y 50.000, ambos incluidos?", o: ["WHERE precio BETWEEN 10000 AND 50000", "WHERE precio > 10000 AND precio < 50000", "WHERE precio IN (10000, 50000)", "WHERE 10000 < precio OR precio < 50000"], a: 0, e: "BETWEEN incluye los dos extremos. Con > y < quedarían por fuera 10.000 y 50.000." },
    { g: "s-join", q: "Quieres TODOS los clientes, tengan o no pedidos. ¿Qué JOIN usas?", o: ["clientes LEFT JOIN pedidos", "clientes INNER JOIN pedidos", "pedidos INNER JOIN clientes", "clientes CROSS JOIN pedidos"], a: 0, e: "LEFT JOIN conserva todas las filas de la tabla de la izquierda (clientes). INNER JOIN dejaría fuera a los clientes sin pedidos." },
    { g: "s-join", q: "¿Qué hace esta consulta?", c: "SELECT c.nombre\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nWHERE p.id IS NULL;", o: ["Lista los clientes que no tienen pedidos", "Lista los pedidos sin cliente", "Lista todos los clientes", "Da error por el alias"], a: 0, e: "LEFT JOIN pone NULL en las columnas de pedidos cuando un cliente no tiene ninguno; WHERE p.id IS NULL se queda solo con esos." },
    { g: "s-null", q: "¿Cuál encuentra los clientes SIN email?", o: ["WHERE email IS NULL", "WHERE email = NULL", "WHERE email == ''", "WHERE NOT email"], a: 0, e: "NULL no se compara con =. Siempre IS NULL o IS NOT NULL." },
    { g: "s-null", q: "Una columna tiene los valores 5, NULL, 7. ¿Qué devuelven COUNT(*) y COUNT(columna)?", o: ["3 y 2", "3 y 3", "2 y 2", "2 y 3"], a: 0, e: "COUNT(*) cuenta filas (3). COUNT(columna) ignora los NULL (2)." },
    { g: "s-dml", q: "¿Qué pasa con <code>DELETE FROM pedidos;</code>?", o: ["Borra TODAS las filas de pedidos", "Da error porque falta WHERE", "Borra la tabla completa con su estructura", "No hace nada"], a: 0, e: "Sin WHERE se borran todas las filas. La tabla sigue existiendo vacía. DROP TABLE borraría la tabla." },
    { g: "s-dml", q: "¿Cuál sube 10% el precio de los productos de la categoría Hogar?", o: ["UPDATE productos SET precio = precio * 1.1 WHERE categoria = 'Hogar';", "UPDATE productos precio = precio + 10% WHERE categoria = 'Hogar';", "ALTER productos SET precio = precio * 1.1;", "INSERT INTO productos (precio) VALUES (precio * 1.1);"], a: 0, e: "UPDATE tabla SET columna = valor WHERE condición. Subir 10% es multiplicar por 1,1." },
    { g: "s-ddl", q: "¿Qué restricción impide que dos usuarios tengan el mismo email?", o: ["UNIQUE", "NOT NULL", "CHECK", "DEFAULT"], a: 0, e: "UNIQUE prohíbe valores repetidos. NOT NULL prohíbe vacíos. CHECK valida una condición." },
    { g: "s-ddl", q: "¿Qué es una FOREIGN KEY?", o: ["Una columna que apunta a la llave primaria de otra tabla", "La llave primaria de la tabla", "Una columna que no puede repetirse", "Un índice para buscar más rápido"], a: 0, e: "Por ejemplo, pedidos.cliente_id apunta a clientes.id: relaciona las dos tablas." },
    { g: "s-lite", q: "En SQLite, ¿qué devuelve <code>SELECT 7/2;</code>?", o: ["3", "3.5", "4", "Error"], a: 0, e: "En SQLite, entero dividido entero da entero (se corta el decimal). Para 3.5: 7/2.0 o 7*1.0/2." },
    { g: "s-lite", q: "En SQLite, ¿cómo sacas el año de la columna fecha = '2026-12-17'?", o: ["strftime('%Y', fecha)", "YEAR(fecha)", "EXTRACT(YEAR FROM fecha)", "fecha.year"], a: 0, e: "SQLite no tiene YEAR(); usa strftime('%Y', fecha), que devuelve el texto '2026'." },
    { g: "s-lite", q: "En SQLite, ¿cómo unes nombre y ciudad en un solo texto?", o: ["nombre || ' - ' || ciudad", "nombre + ' - ' + ciudad", "CONCAT_WS(nombre, ciudad)", "nombre & ciudad"], a: 0, e: "En SQLite el operador para concatenar es ||." },
    { g: "s-sub", q: "¿Qué hace esta consulta?", c: "SELECT nombre FROM empleados\nWHERE salario > (SELECT AVG(salario) FROM empleados);", o: ["Lista los empleados que ganan más que el promedio", "Lista el salario promedio", "Lista los empleados que ganan el promedio", "Da error, no se puede anidar"], a: 0, e: "La subconsulta calcula el promedio y la consulta externa compara cada salario con ese número." },
    { g: "s-select", kind: "sql", q: "Muestra <b>nombre</b> y <b>ciudad</b> de los clientes de <b>Medellín</b>, ordenados por nombre de la A a la Z.", start: "SELECT \n", sol: "SELECT nombre, ciudad FROM clientes WHERE ciudad = 'Medellín' ORDER BY nombre;" },
    { g: "s-select", kind: "sql", q: "Muestra <b>nombre</b> y <b>precio</b> de los 3 productos más caros.", start: "SELECT \n", sol: "SELECT nombre, precio FROM productos ORDER BY precio DESC LIMIT 3;" },
    { g: "s-agg", kind: "sql", q: "Muestra cada <b>ciudad</b> y cuántos clientes tiene (<b>total</b>), solo las ciudades con 2 o más clientes, de mayor a menor cantidad.", start: "SELECT \n", sol: "SELECT ciudad, COUNT(*) AS total FROM clientes GROUP BY ciudad HAVING COUNT(*) >= 2 ORDER BY total DESC;" },
    { g: "s-join", kind: "sql", q: "Muestra el <b>nombre</b> de cada cliente y la <b>suma</b> de sus pedidos con estado <b>'pagado'</b>, de mayor a menor suma. Solo clientes con al menos un pedido pagado.", start: "SELECT \n", sol: "SELECT c.nombre, SUM(p.total) AS suma FROM clientes c JOIN pedidos p ON p.cliente_id = c.id WHERE p.estado = 'pagado' GROUP BY c.id, c.nombre ORDER BY suma DESC;" },
    { g: "s-join", kind: "sql", q: "Muestra el <b>nombre</b> de los clientes que NO tienen ningún pedido.", start: "SELECT \n", sol: "SELECT c.nombre FROM clientes c LEFT JOIN pedidos p ON p.cliente_id = c.id WHERE p.id IS NULL;" },
    { g: "s-sub", kind: "sql", q: "Muestra <b>nombre</b> y <b>precio</b> de los productos cuyo precio es mayor que el precio promedio de todos los productos.", start: "SELECT \n", sol: "SELECT nombre, precio FROM productos WHERE precio > (SELECT AVG(precio) FROM productos);" },
    { g: "s-dml", kind: "sql", q: "Sube un <b>10%</b> el precio de todos los productos de la categoría <b>'Hogar'</b>. (Se revisa cómo queda la tabla productos.)", start: "UPDATE \n", sol: "UPDATE productos SET precio = precio * 1.1 WHERE categoria = 'Hogar';", check: "SELECT id, ROUND(precio, 2) FROM productos ORDER BY id;" },
    { g: "s-dml", kind: "sql", q: "Borra todos los pedidos con estado <b>'cancelado'</b>. (Se revisa cómo queda la tabla pedidos.)", start: "DELETE \n", sol: "DELETE FROM pedidos WHERE estado = 'cancelado';", check: "SELECT id FROM pedidos ORDER BY id;" },
    { g: "s-dml", kind: "sql", q: "Agrega el producto con id <b>11</b>, nombre <b>'Lámpara'</b>, categoría <b>'Hogar'</b>, precio <b>85000</b> y stock <b>12</b>.", start: "INSERT INTO \n", sol: "INSERT INTO productos (id, nombre, categoria, precio, stock) VALUES (11, 'Lámpara', 'Hogar', 85000, 12);", check: "SELECT id, nombre, categoria, precio, stock FROM productos ORDER BY id;" }
  ],
  aws: [
    { g: "w-shared", q: "Según el modelo de responsabilidad compartida, ¿quién actualiza el sistema operativo de una instancia EC2?", o: ["El cliente", "AWS", "Ambos por igual", "Nadie, es automático"], a: 0, e: "En EC2 tú administras el sistema operativo invitado. AWS se encarga del hardware y la virtualización." },
    { g: "w-shared", q: "¿Cuál es responsabilidad de AWS?", o: ["La seguridad física de los centros de datos", "Cifrar los datos del cliente", "Crear usuarios IAM", "Configurar los Security Groups"], a: 0, e: "AWS cuida la seguridad DE la nube: edificios, hardware, red física." },
    { g: "w-compute", q: "¿Qué servicio ejecuta código SIN administrar servidores y cobra solo por ejecución?", o: ["AWS Lambda", "Amazon EC2", "Amazon S3", "Amazon CloudWatch"], a: 0, e: "Lambda es serverless: subes la función y pagas por cada invocación y su duración." },
    { g: "w-compute", q: "¿Qué servicio agrega o quita instancias EC2 automáticamente según la demanda?", o: ["EC2 Auto Scaling", "Elastic Load Balancing", "CloudFront", "AWS Config"], a: 0, e: "Auto Scaling ajusta la cantidad de instancias. El balanceador (ELB) solo reparte el tráfico." },
    { g: "w-compute", q: "¿Qué es Amazon EC2?", o: ["Servidores virtuales en la nube", "Una base de datos NoSQL", "Un servicio de almacenamiento de objetos", "Un servicio de DNS"], a: 0, e: "EC2 = Elastic Compute Cloud: máquinas virtuales que alquilas por tiempo." },
    { g: "w-storage", q: "¿Qué servicio sirve para guardar archivos (fotos, copias de seguridad) como objetos?", o: ["Amazon S3", "Amazon EC2", "Amazon RDS", "AWS Lambda"], a: 0, e: "S3 = Simple Storage Service: almacenamiento de objetos casi ilimitado." },
    { g: "w-storage", q: "Debes guardar documentos legales por 7 años al menor costo; casi nunca se consultan. ¿Qué usas?", o: ["Amazon S3 Glacier", "Amazon EBS", "Amazon EFS", "Amazon DynamoDB"], a: 0, e: "Glacier es para archivo de largo plazo, muy barato, con recuperación lenta." },
    { g: "w-storage", q: "¿Qué es Amazon EBS?", o: ["El disco que se conecta a una instancia EC2", "Un almacenamiento de objetos", "Un archivo compartido entre muchas instancias", "Una red de entrega de contenido"], a: 0, e: "EBS = Elastic Block Store: volúmenes de disco para EC2. EFS es el que se comparte entre muchas." },
    { g: "w-db", q: "Necesitas una base de datos relacional (SQL) administrada por AWS. ¿Cuál usas?", o: ["Amazon RDS", "Amazon DynamoDB", "Amazon S3", "Amazon ElastiCache"], a: 0, e: "RDS administra motores SQL como MySQL o PostgreSQL. DynamoDB es NoSQL." },
    { g: "w-db", q: "¿Qué servicio es una base de datos NoSQL clave-valor de baja latencia y serverless?", o: ["Amazon DynamoDB", "Amazon RDS", "Amazon Redshift", "Amazon Aurora"], a: 0, e: "DynamoDB: NoSQL, respuestas en milisegundos, sin servidores que administrar." },
    { g: "w-db", q: "¿Qué servicio es un data warehouse para análisis de grandes volúmenes de datos?", o: ["Amazon Redshift", "Amazon DynamoDB", "Amazon RDS", "Amazon SQS"], a: 0, e: "Redshift está hecho para consultas analíticas (BI) sobre muchos datos." },
    { g: "w-iam", q: "¿Qué es el principio de mínimo privilegio?", o: ["Dar solo los permisos necesarios para la tarea", "Dar todos los permisos al administrador", "Usar siempre la cuenta root", "Quitar todos los permisos"], a: 0, e: "Cada usuario o servicio recibe lo justo para su trabajo, nada más." },
    { g: "w-iam", q: "Una instancia EC2 necesita leer un bucket de S3. ¿Cuál es la forma más segura?", o: ["Asignarle un rol de IAM", "Guardar las claves de acceso en el código", "Usar las credenciales de la cuenta root", "Hacer público el bucket"], a: 0, e: "Los roles dan credenciales temporales sin guardar claves en ningún lado." },
    { g: "w-iam", q: "¿Qué agrega una segunda capa de seguridad al iniciar sesión?", o: ["MFA (autenticación multifactor)", "Un Security Group", "CloudTrail", "Una política de bucket"], a: 0, e: "MFA pide algo más que la contraseña, como un código del celular." },
    { g: "w-iam", q: "¿Qué es un grupo de IAM?", o: ["Un conjunto de usuarios que comparten permisos", "Un conjunto de instancias EC2", "Una región de AWS", "Un tipo de rol temporal"], a: 0, e: "Pones los usuarios en un grupo y le asignas las políticas al grupo." },
    { g: "w-global", q: "¿Qué es una Zona de Disponibilidad (AZ)?", o: ["Uno o más centros de datos aislados dentro de una región", "Un país donde AWS opera", "Un punto de caché de CloudFront", "Una cuenta de AWS"], a: 0, e: "Cada región tiene varias AZ separadas. Usar varias AZ da alta disponibilidad." },
    { g: "w-global", q: "¿Cómo logras que tu aplicación siga funcionando si falla un centro de datos?", o: ["Desplegarla en varias Zonas de Disponibilidad", "Usar una instancia más grande", "Usar instancias Spot", "Activar CloudTrail"], a: 0, e: "Varias AZ = si una cae, las otras siguen atendiendo." },
    { g: "w-price", q: "Una carga de trabajo estable que correrá 3 años. ¿Qué opción de precio ahorra más?", o: ["Reserved Instances o Savings Plans", "On-Demand", "Spot", "Free Tier"], a: 0, e: "Comprometerte a 1 o 3 años da grandes descuentos para cargas estables." },
    { g: "w-price", q: "Un trabajo de procesamiento que puede interrumpirse sin problema y debe ser lo más barato posible. ¿Qué usas?", o: ["Instancias Spot", "Instancias On-Demand", "Instancias reservadas", "Hosts dedicados"], a: 0, e: "Spot usa capacidad sobrante con hasta ~90% de descuento, pero AWS puede reclamarla." },
    { g: "w-price", q: "¿Qué herramienta te avisa cuando tu gasto supera un monto que definiste?", o: ["AWS Budgets", "AWS CloudTrail", "Amazon Inspector", "AWS Shield"], a: 0, e: "Budgets permite poner un presupuesto y recibir alertas." },
    { g: "w-mon", q: "¿Qué servicio registra QUIÉN hizo cada llamada a la API en tu cuenta?", o: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Trusted Advisor", "Amazon Inspector"], a: 0, e: "CloudTrail es la auditoría: quién, qué, cuándo y desde dónde." },
    { g: "w-mon", q: "Quieres una alarma cuando el uso de CPU de una instancia pase de 80%. ¿Qué usas?", o: ["Amazon CloudWatch", "AWS CloudTrail", "AWS Config", "Amazon Route 53"], a: 0, e: "CloudWatch recoge métricas y dispara alarmas." },
    { g: "w-net", q: "¿Qué servicio es una red de entrega de contenido (CDN) que acerca el contenido a los usuarios?", o: ["Amazon CloudFront", "Amazon Route 53", "Amazon VPC", "Elastic Load Balancing"], a: 0, e: "CloudFront guarda copias en edge locations cerca del usuario." },
    { g: "w-net", q: "¿Qué actúa como firewall virtual a nivel de instancia EC2?", o: ["Security Group", "Route 53", "Internet Gateway", "CloudFront"], a: 0, e: "El Security Group decide qué tráfico entra y sale de la instancia." },
    { g: "w-net", q: "¿Qué servicio es el DNS de AWS?", o: ["Amazon Route 53", "Amazon CloudFront", "AWS Direct Connect", "Amazon VPC"], a: 0, e: "Route 53 traduce nombres de dominio a direcciones IP." },
    { g: "w-ai", q: "¿Qué servicio sirve para construir, entrenar y desplegar modelos de machine learning?", o: ["Amazon SageMaker", "Amazon Rekognition", "Amazon Polly", "AWS Glue"], a: 0, e: "SageMaker cubre todo el ciclo de ML. Rekognition y Polly son servicios ya entrenados." },
    { g: "w-ai", q: "¿Qué servicio desacopla partes de una aplicación con una cola de mensajes?", o: ["Amazon SQS", "Amazon SNS", "Amazon SES", "AWS Step Functions"], a: 0, e: "SQS = cola. SNS = notificaciones a muchos suscriptores (publicar/suscribir)." }
  ],
  prob: [
    { g: "p-logic", q: "\"Todos los A son B\" y \"algunos B son C\". ¿Qué se puede asegurar con certeza?", o: ["Ninguna de estas se puede asegurar", "Algunos A son C", "Algunos C son A", "Todos los B son A"], a: 0, e: "Los B que son C pueden ser justo los que NO son A. No hay conclusión necesaria." },
    { g: "p-logic", q: "\"Ningún abogado es médico\" y \"algunos profesores son abogados\". ¿Qué es seguro?", o: ["Algunos profesores no son médicos", "Ningún profesor es médico", "Todos los médicos son profesores", "Algunos médicos son abogados"], a: 0, e: "Los profesores que son abogados no pueden ser médicos. Entonces algunos profesores no son médicos." },
    { g: "p-logic", q: "\"Si llueve, la calle se moja.\" La calle NO está mojada. ¿Qué se concluye?", o: ["No llovió", "Llovió", "No se puede saber nada", "La calle está seca porque hace sol"], a: 0, e: "Es el modus tollens: si A entonces B; no B, por lo tanto no A." },
    { g: "p-logic", q: "\"Si llueve, la calle se moja.\" La calle SÍ está mojada. ¿Qué se concluye con certeza?", o: ["Nada con certeza: pudo mojarse por otra causa", "Llovió", "No llovió", "Va a llover"], a: 0, e: "Afirmar el consecuente es una falacia: la calle pudo mojarse por un camión de riego." },
    { g: "p-order", q: "Ana llegó antes que Beto. Carla llegó después de Beto. Diana llegó antes que Ana. ¿Quién llegó de tercero?", o: ["Beto", "Ana", "Carla", "Diana"], a: 0, e: "Orden: Diana, Ana, Beto, Carla. El tercero es Beto." },
    { g: "p-order", q: "En una fila de 5, Luis está en el centro. Marta está justo delante de Luis y Nora es la última. ¿En qué posición está Marta?", o: ["2", "1", "3", "4"], a: 0, e: "El centro de 5 es la posición 3 (Luis). Justo delante es la 2." },
    { g: "p-logic", q: "Un contrato dice: \"Se paga la multa si hay retraso Y no hubo fuerza mayor.\" Hubo retraso y hubo fuerza mayor. ¿Se paga?", o: ["No", "Sí", "Solo la mitad", "No se puede saber"], a: 0, e: "Con Y deben cumplirse las dos condiciones. \"No hubo fuerza mayor\" es falsa, así que no se paga." },
    { g: "p-order", q: "¿Qué número falta? 3 → 9, 5 → 25, 7 → ?", o: ["49", "14", "21", "35"], a: 0, e: "Cada número se eleva al cuadrado: 7 × 7 = 49." }
  ]
};

// ---------- Generadores (preguntas infinitas) ----------
var GEN = {};
(function () {
  function rnd(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function money(n) { return "$" + Math.round(n).toLocaleString("es-CO"); }
  function shuffleOpts(r, correct, wrongs) {
    var seen = {}, list = [];
    [correct].concat(wrongs).forEach(function (x) { var k = String(x); if (!seen[k]) { seen[k] = 1; list.push(k); } });
    var c = Number(correct), step = 1;
    while (list.length < 4 && !isNaN(c)) { var k2 = String(c + (step % 2 ? 1 : -1) * (Math.ceil(step / 2) + 1)); if (!seen[k2]) { seen[k2] = 1; list.push(k2); } step++; }
    var order = list.map(function (x, i) { return [r(), i]; }).sort(function (a, b) { return a[0] - b[0]; });
    var o = order.map(function (p) { return list[p[1]]; });
    return { o: o, a: o.indexOf(String(correct)) };
  }
  GEN.shuffleOpts = shuffleOpts;

  // Resolución de problemas
  GEN.prob = [
    function (r) {
      var p = rnd(r, 6, 20) * 10000, d = pick(r, [10, 15, 20, 25, 30, 40]), t = pick(r, [5, 10, 19]);
      var res = p * (1 - d / 100) * (1 + t / 100);
      var s = shuffleOpts(r, money(res), [money(p * (1 - (d - t) / 100)), money(p * (1 - d / 100)), money(p * (1 + t / 100) * (1 - d / 100) + 1000 * rnd(r, 1, 4))]);
      return { g: "p-pct", q: "Un artículo cuesta " + money(p) + ". Tiene " + d + "% de descuento y sobre ese precio se cobra " + t + "% de impuesto. ¿Cuánto pagas?", o: s.o, a: s.a, e: money(p) + " × " + (1 - d / 100).toFixed(2).replace(".", ",") + " × " + (1 + t / 100).toFixed(2).replace(".", ",") + " = " + money(res) + ". Los porcentajes se aplican uno después del otro, no se restan entre sí." };
    },
    function (r) {
      var h = rnd(r, 6, 14), m = pick(r, [15, 20, 35, 40, 45, 50, 55]), dh = rnd(r, 1, 4), dm = pick(r, [25, 30, 40, 45, 50]);
      var tot = h * 60 + m + dh * 60 + dm, f = function (x) { return Math.floor(x / 60) + ":" + ("0" + (x % 60)).slice(-2); };
      var s = shuffleOpts(r, f(tot), [f(tot - 60), f(tot + 10), f(tot - 10)]);
      return { g: "p-time", q: "Un bus sale a las " + f(h * 60 + m) + " y el viaje dura " + dh + " h " + dm + " min. ¿A qué hora llega?", o: s.o, a: s.a, e: f(h * 60 + m) + " + " + dh + " h = " + f(h * 60 + m + dh * 60) + "; + " + dm + " min = " + f(tot) + ". Si los minutos pasan de 60, sube una hora." };
    },
    function (r) {
      var pairs = [[6, 3, 2], [12, 6, 4], [4, 12, 3], [10, 15, 6], [20, 5, 4], [6, 12, 4], [3, 6, 2], [8, 24, 6]];
      var p = pick(r, pairs), s = shuffleOpts(r, p[2] + " horas", [(p[0] + p[1]) / 2 + " horas", (p[0] + p[1]) + " horas", Math.abs(p[0] - p[1]) + " horas", (p[2] + 1) + " horas"].slice(0, 3));
      return { g: "p-rate", q: "Ana pinta una pared en " + p[0] + " horas y Beto en " + p[1] + " horas. Si trabajan juntos, ¿cuánto tardan?", o: s.o, a: s.a, e: "Por hora: Ana hace 1/" + p[0] + " y Beto 1/" + p[1] + ". Juntos hacen 1/" + p[0] + " + 1/" + p[1] + " = 1/" + p[2] + " por hora → " + p[2] + " horas." };
    },
    function (r) {
      var n = rnd(r, 2, 5), unit = rnd(r, 2, 9) * 1500, m = n + rnd(r, 1, 6);
      var s = shuffleOpts(r, money(unit * m), [money(unit * m + unit), money(unit * n + m * 1000), money(unit * (m - 1))]);
      return { g: "p-prop", q: n + " cuadernos cuestan " + money(unit * n) + ". ¿Cuánto cuestan " + m + " cuadernos?", o: s.o, a: s.a, e: "Uno cuesta " + money(unit * n) + " ÷ " + n + " = " + money(unit) + ". Por " + m + ": " + money(unit * m) + "." };
    },
    function (r) {
      var w = pick(r, [[4, 6, 8], [3, 10, 5], [6, 4, 8], [5, 12, 10], [2, 9, 6]]), res = w[0] * w[1] / w[2];
      var s = shuffleOpts(r, res + " días", [w[1] * w[2] / w[0] + " días", (w[1] + w[2] - w[0]) + " días", (res + 1) + " días"]);
      return { g: "p-prop", q: w[0] + " obreros terminan una obra en " + w[1] + " días. ¿Cuántos días tardan " + w[2] + " obreros trabajando al mismo ritmo?", o: s.o, a: s.a, e: "Es proporción INVERSA: más obreros, menos días. Trabajo total = " + w[0] + " × " + w[1] + " = " + (w[0] * w[1]) + " días-obrero. ÷ " + w[2] + " = " + res + " días." };
    },
    function (r) {
      var notas = [rnd(r, 30, 45) / 10, rnd(r, 30, 45) / 10, rnd(r, 30, 45) / 10], meta = pick(r, [3.5, 4.0, 3.8]);
      var falta = Math.round((meta * 4 - notas[0] - notas[1] - notas[2]) * 10) / 10;
      if (falta > 5 || falta < 0) { notas = [3.5, 3.8, 4.2]; meta = 4.0; falta = 4.5; }
      var f = function (x) { return x.toFixed(1).replace(".", ","); };
      var s = shuffleOpts(r, f(falta), [f(meta), f(falta - 0.3), f(falta + 0.4)]);
      return { g: "p-avg", q: "Tienes las notas " + notas.map(f).join(", ") + ". ¿Qué nota necesitas en la cuarta para que el promedio de las 4 sea " + f(meta) + "?", o: s.o, a: s.a, e: "La suma de las 4 debe ser " + f(meta) + " × 4 = " + f(meta * 4) + ". Ya llevas " + f(notas[0] + notas[1] + notas[2]) + ". Te falta " + f(falta) + "." };
    },
    function (r) {
      var v = pick(r, [40, 60, 80, 90]), t = pick(r, [1.5, 2.5, 0.75, 3.5]), d = v * t;
      var tt = function (x) { var h = Math.floor(x), m = Math.round((x - h) * 60); return (h ? h + " h " : "") + (m ? m + " min" : "").trim(); };
      var s = shuffleOpts(r, d + " km", [(v * Math.floor(t) + 30) + " km", (d + v / 2) + " km", (v + t * 10) + " km"]);
      return { g: "p-speed", q: "Un carro va a " + v + " km/h durante " + tt(t) + ". ¿Qué distancia recorre?", o: s.o, a: s.a, e: "distancia = velocidad × tiempo = " + v + " × " + String(t).replace(".", ",") + " h = " + d + " km. Los minutos se pasan a horas: 30 min = 0,5 h; 45 min = 0,75 h." };
    }
  ];

  // Series numéricas y de letras
  GEN.series = [
    function (r) {
      var a = rnd(r, 1, 9), d = rnd(r, 2, 9), s = [];
      for (var i = 0; i < 5; i++) s.push(a + d * i);
      var ans = a + d * 5, o = shuffleOpts(r, ans, [ans + 1, ans - d + 1, ans + d]);
      return { g: "x-num", q: "¿Qué número sigue?  " + s.join(", ") + ", ?", o: o.o, a: o.a, e: "Cada número suma " + d + ". " + s[4] + " + " + d + " = " + ans + "." };
    },
    function (r) {
      var a = rnd(r, 1, 4), k = rnd(r, 2, 4), d = rnd(r, 1, 3), s = [a], diffs = [];
      for (var i = 0; i < 4; i++) { var df = k + d * i; diffs.push(df); s.push(s[i] + df); }
      var nd = k + d * 4, ans = s[4] + nd, o = shuffleOpts(r, ans, [ans - d, ans + d, s[4] + diffs[3]]);
      return { g: "x-num", q: "¿Qué número sigue?  " + s.join(", ") + ", ?", o: o.o, a: o.a, e: "Las diferencias son " + diffs.join(", ") + " (crecen de " + d + " en " + d + "). La siguiente diferencia es " + nd + ": " + s[4] + " + " + nd + " = " + ans + "." };
    },
    function (r) {
      var a = rnd(r, 1, 5), m = pick(r, [2, 3]), s = [];
      for (var i = 0; i < 5; i++) s.push(a * Math.pow(m, i));
      var ans = a * Math.pow(m, 5), o = shuffleOpts(r, ans, [ans - s[4], s[4] + s[3], ans + m]);
      return { g: "x-num", q: "¿Qué número sigue?  " + s.join(", ") + ", ?", o: o.o, a: o.a, e: "Cada número se multiplica por " + m + ". " + s[4] + " × " + m + " = " + ans + "." };
    },
    function (r) {
      var a = rnd(r, 1, 9), b = rnd(r, 20, 40), da = rnd(r, 2, 5), db = rnd(r, 2, 5), s = [];
      for (var i = 0; i < 6; i++) s.push(i % 2 === 0 ? a + da * (i / 2) : b - db * ((i - 1) / 2));
      var ans = a + da * 3, o = shuffleOpts(r, ans, [b - db * 3, ans + da, s[5] - db]);
      return { g: "x-num", q: "¿Qué número sigue?  " + s.join(", ") + ", ?", o: o.o, a: o.a, e: "Son dos series intercaladas. Posiciones 1, 3, 5: " + [s[0], s[2], s[4]].join(", ") + " (suma " + da + "). Posiciones 2, 4, 6: " + [s[1], s[3], s[5]].join(", ") + " (resta " + db + "). Sigue la primera: " + s[4] + " + " + da + " = " + ans + "." };
    },
    function (r) {
      var st = rnd(r, 1, 4), s = [];
      for (var i = 0; i < 5; i++) s.push((st + i) * (st + i));
      var n = st + 5, ans = n * n, o = shuffleOpts(r, ans, [ans - 1, s[4] + (s[4] - s[3]), ans + n]);
      return { g: "x-num", q: "¿Qué número sigue?  " + s.join(", ") + ", ?", o: o.o, a: o.a, e: "Son cuadrados: " + (st) + "², " + (st + 1) + "², … El siguiente es " + n + "² = " + ans + "." };
    },
    function (r) {
      var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", k = rnd(r, 2, 4), st = rnd(r, 0, 6), s = [];
      for (var i = 0; i < 5; i++) s.push(A[st + k * i]);
      var ans = A[st + k * 5], o = shuffleOpts(r, ans, [A[st + k * 5 - 1], A[st + k * 5 + 1], A[st + k * 4 + 1]]);
      return { g: "x-let", q: "¿Qué letra sigue?  " + s.join(", ") + ", ?", o: o.o, a: o.a, e: "Pasando a números: " + s.map(function (c) { return A.indexOf(c) + 1; }).join(", ") + ". Suma " + k + " cada vez → " + (A.indexOf(ans) + 1) + " = " + ans + "." };
    }
  ];
})();

// Base de datos de práctica (SQLite)
var SQL_SETUP = [
  "CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, ciudad TEXT, email TEXT UNIQUE);",
  "INSERT INTO clientes VALUES (1,'Valentina Ríos','Medellín','vale@correo.co'),(2,'Andrés Gómez','Bogotá','andres@correo.co'),(3,'Camila Torres','Cali',NULL),(4,'Mateo López','Medellín','mateo@correo.co'),(5,'Sara Díaz','Bogotá','sara@correo.co'),(6,'Julián Mora','Barranquilla',NULL),(7,'Laura Peña','Medellín','laura@correo.co'),(8,'Daniel Ruiz','Medellín','daniel@correo.co');",
  "CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, categoria TEXT, precio REAL, stock INTEGER);",
  "INSERT INTO productos VALUES (1,'Portátil','Tecnología',2800000,5),(2,'Mouse','Tecnología',45000,40),(3,'Monitor','Tecnología',750000,8),(4,'Silla','Hogar',420000,15),(5,'Escritorio','Hogar',650000,6),(6,'Cuaderno','Papelería',9000,120),(7,'Bolígrafo','Papelería',2500,300),(8,'Audífonos','Tecnología',180000,25),(9,'Cojín','Hogar',55000,30),(10,'Agenda','Papelería',32000,50);",
  "CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id), fecha TEXT, total REAL, estado TEXT);",
  "INSERT INTO pedidos VALUES (1,1,'2026-10-02',2845000,'pagado'),(2,2,'2026-10-05',420000,'pagado'),(3,1,'2026-10-20',9000,'pendiente'),(4,4,'2026-11-01',750000,'pagado'),(5,5,'2026-11-03',180000,'cancelado'),(6,2,'2026-11-15',650000,'pagado'),(7,7,'2026-11-28',57500,'pagado'),(8,4,'2026-12-01',45000,'cancelado'),(9,1,'2026-12-05',32000,'pagado'),(10,8,'2026-12-09',55000,'pendiente');",
  "CREATE TABLE empleados (id INTEGER PRIMARY KEY, nombre TEXT, area TEXT, salario REAL, ciudad TEXT);",
  "INSERT INTO empleados VALUES (1,'Paula','Ventas',3200000,'Bogotá'),(2,'Felipe','Ventas',2900000,'Medellín'),(3,'Natalia','Datos',5200000,'Bogotá'),(4,'Santiago','Datos',4800000,'Cali'),(5,'Mariana','Ventas',3100000,'Bogotá'),(6,'Tomás','Legal',4500000,'Bogotá'),(7,'Isabella','Datos',6100000,'Medellín'),(8,'Juan','Ventas',2700000,'Cali');"
].join("\n");
if (typeof module !== "undefined") module.exports = { LESSONS: LESSONS, BANK: BANK, GEN: GEN, SQL_SETUP: SQL_SETUP };
