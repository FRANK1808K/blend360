// Ejercicios de práctica con el formato de las pruebas de código:
// funciones por tramos con validaciones, cifrado César y UPDATE/DELETE.
// Se cargan después de bank.js y se suman a LESSONS, BANK y SQL_SETUP.
(function () {
  var L = {
    "a-tier": { t: "Tarifas por tramos (if / elif con validaciones)", b:
      "Receta en 4 pasos:<br><b>1. Validar primero</b>, en el orden que diga el enunciado: <code>if horas &lt; 0: return -1</code>, luego <code>if minutos &lt; 0 or minutos &gt; 59: return -2</code>.<br>" +
      "<b>2. Pasar todo a una sola unidad</b>: <code>total = horas * 60 + minutos</code>.<br>" +
      "<b>3. Tramos de menor a mayor con elif</b>: <code>if total &lt;= 15: return 0</code> / <code>elif total &lt;= 60: return 3000</code> / … Solo entra al PRIMER tramo que se cumple.<br>" +
      "<b>4. \"Por cada hora completa adicional\"</b> = división entera: <code>extra = (total - 180) // 60</code>.<br>" +
      "OJO: usa <code>return</code>, no <code>print</code>. No uses <code>input()</code> dentro de la función. El bloque <code>if __name__ == \"__main__\":</code> que trae la plantilla NO se toca.<br>" +
      "Cuidado con los bordes: ¿dice \"más de\" (<code>&gt;</code>) o \"hasta\" (<code>&lt;=</code>)? Prueba justo en el límite (15, 60, 180 minutos)." },
    "r-caesar": { t: "Cifrado César", b:
      "Cada letra se corre <b>k</b> posiciones en el alfabeto: con k = 3, a→d, b→e, … x→a (da la vuelta).<br>" +
      "Truco sin fórmulas raras: <code>abc = \"abcdefghijklmnopqrstuvwxyz\"</code>. La posición de una letra es <code>abc.index(c)</code>. La nueva letra es <code>abc[(abc.index(c) + k) % 26]</code>. El <code>% 26</code> hace que dé la vuelta (también con k negativo o mayor que 26).<br>" +
      "Recorre el texto con <code>for c in texto:</code> y arma el resultado con <code>resultado += …</code>. Si la letra está en mayúsculas usa <code>abc.upper()</code>. Lo que no sea letra (espacios, comas, números) se copia igual.<br>" +
      "Descifrar = cifrar con <b>-k</b>." },
    "s-upd": { t: "UPDATE paso a paso", b:
      "<code>UPDATE tabla SET columna = valor WHERE condición;</code><br>" +
      "Varias columnas: <code>SET club = 'Libre', salario = 0</code> (con coma, un solo SET).<br>" +
      "Sobre el valor actual: <code>SET goles = goles + 1</code>, <code>SET salario = salario * 1.1</code> (10 % más).<br>" +
      "Texto entre comillas simples y escrito EXACTO como en el enunciado: <code>'Atlético Nacional'</code>.<br>" +
      "Vacío es <code>IS NULL</code>, nunca <code>= NULL</code>.<br>" +
      "Mezclas de OR y AND: usa paréntesis. <code>WHERE (club = 'Junior' OR club = 'Santa Fe') AND edad &gt;= 30</code>. También sirve <code>club IN ('Junior', 'Santa Fe')</code>." },
    "s-del": { t: "DELETE y los datos que no existen", b:
      "<code>DELETE FROM tabla WHERE condición;</code> Sin WHERE se borra TODO.<br>" +
      "<b>Los casos ocultos usan OTROS datos.</b> Nunca escribas ids a mano (<code>WHERE id IN (4, 8)</code>) aunque funcione con la tabla que ves: filtra con lo que dice el enunciado (club, edad, posición).<br>" +
      "Si el club o el jugador que piden <b>no existe</b> en la tabla de ejemplo, igual escribe la instrucción: está bien que afecte 0 filas. No inventes datos ni cambies otra cosa.<br>" +
      "\"Los clubes A y B\" en español = <code>club = 'A' OR club = 'B'</code> (un jugador no puede estar en los dos a la vez)." }
  };
  for (var k in L) LESSONS[k] = L[k];

  var TPL = "\n\n# En TestGorilla, aquí abajo viene un bloque if __name__ == \"__main__\": con input().\n# NO lo toques: solo completa la función de arriba y termina con return.\n";

  BANK.algo.push(
    { g: "a-tier", kind: "py", q: "<b>Alquiler de bicicletas.</b> Escribe <code>costo_bicicleta(horas, minutos)</code> que devuelva cuánto se paga:<ul><li>Hasta 15 minutos en total: <b>0</b> (gratis).</li><li>Más de 15 minutos y hasta 1 hora: <b>3000</b>.</li><li>Más de 1 hora y hasta 3 horas: <b>6000</b>.</li><li>Más de 3 horas: <b>6000 más 2000 por cada hora completa adicional</b> después de las 3 horas.</li></ul>Validaciones: devuelve <b>-1</b> si las horas son negativas y <b>-2</b> si los minutos no están entre 0 y 59. Revisa primero las horas.<br>Ejemplo: 4 horas y 59 minutos → 8000 (hay 1 hora completa después de las 3).",
      start: "def costo_bicicleta(horas, minutos):\n    # tu código aquí\n    pass\n" + TPL,
      sol: "def costo_bicicleta(horas, minutos):\n    if horas < 0:\n        return -1\n    if minutos < 0 or minutos > 59:\n        return -2\n    total = horas * 60 + minutos\n    if total <= 15:\n        return 0\n    elif total <= 60:\n        return 3000\n    elif total <= 180:\n        return 6000\n    else:\n        extra = (total - 180) // 60\n        return 6000 + 2000 * extra\n",
      tests: [["costo_bicicleta(0, 10)", "0"], ["costo_bicicleta(2, 30)", "6000"], ["costo_bicicleta(1, 0)", "3000"], ["costo_bicicleta(0, 16)", "3000"], ["costo_bicicleta(3, 0)", "6000"], ["costo_bicicleta(4, 59)", "8000"], ["costo_bicicleta(5, 0)", "10000"], ["costo_bicicleta(-1, 10)", "-1"], ["costo_bicicleta(2, 60)", "-2"], ["costo_bicicleta(-3, 99)", "-1"]] },
    { g: "a-tier", kind: "py", q: "<b>Multa de biblioteca.</b> Escribe <code>multa(dias)</code> según los días de retraso:<ul><li>0 días: <b>0</b>.</li><li>De 1 a 3 días: <b>500 por día</b>.</li><li>De 4 a 10 días: <b>1500 más 1000 por cada día después del día 3</b>.</li><li>Más de 10 días: <b>10000</b> fijo (es el tope).</li></ul>Si <code>dias</code> es negativo, devuelve <b>-1</b>.",
      start: "def multa(dias):\n    # tu código aquí\n    pass\n" + TPL,
      sol: "def multa(dias):\n    if dias < 0:\n        return -1\n    if dias == 0:\n        return 0\n    elif dias <= 3:\n        return 500 * dias\n    elif dias <= 10:\n        return 1500 + 1000 * (dias - 3)\n    else:\n        return 10000\n",
      tests: [["multa(2)", "1000"], ["multa(5)", "3500"], ["multa(0)", "0"], ["multa(3)", "1500"], ["multa(4)", "2500"], ["multa(10)", "8500"], ["multa(11)", "10000"], ["multa(-2)", "-1"]] },
    { g: "a-tier", kind: "py", q: "<b>Envíos.</b> Escribe <code>costo_envio(peso, distancia)</code> (peso en kilos enteros, distancia en km):<ul><li>Peso hasta 1 kg: <b>8000</b>.</li><li>Más de 1 y hasta 5 kg: <b>12000</b>.</li><li>Más de 5 kg: <b>12000 más 1500 por cada kilo por encima de 5</b>.</li><li>Además, si la distancia es <b>mayor que 100</b> km, se suman <b>5000</b>.</li></ul>Validaciones (en este orden): peso menor o igual a 0 → <b>-1</b>; distancia negativa → <b>-2</b>.",
      start: "def costo_envio(peso, distancia):\n    # tu código aquí\n    pass\n" + TPL,
      sol: "def costo_envio(peso, distancia):\n    if peso <= 0:\n        return -1\n    if distancia < 0:\n        return -2\n    if peso <= 1:\n        costo = 8000\n    elif peso <= 5:\n        costo = 12000\n    else:\n        costo = 12000 + 1500 * (peso - 5)\n    if distancia > 100:\n        costo = costo + 5000\n    return costo\n",
      tests: [["costo_envio(1, 50)", "8000"], ["costo_envio(7, 150)", "20000"], ["costo_envio(5, 100)", "12000"], ["costo_envio(2, 101)", "17000"], ["costo_envio(6, 0)", "13500"], ["costo_envio(0, 10)", "-1"], ["costo_envio(3, -5)", "-2"], ["costo_envio(-1, -1)", "-1"]] },
    { g: "a-tier", kind: "py", q: "<b>Entradas a cine.</b> Escribe <code>precio_entrada(edad, estudiante)</code> (<code>estudiante</code> es <code>True</code> o <code>False</code>):<ul><li>Edad negativa: <b>-1</b>.</li><li>Menores de 5 años: <b>0</b>.</li><li>De 5 a 17 años: <b>8000</b>.</li><li>60 años o más: <b>6000</b>.</li><li>De 18 a 59 años: <b>15000</b>, pero si es estudiante paga la mitad: <b>7500</b>.</li></ul>",
      start: "def precio_entrada(edad, estudiante):\n    # tu código aquí\n    pass\n" + TPL,
      sol: "def precio_entrada(edad, estudiante):\n    if edad < 0:\n        return -1\n    if edad < 5:\n        return 0\n    elif edad < 18:\n        return 8000\n    elif edad >= 60:\n        return 6000\n    elif estudiante:\n        return 7500\n    else:\n        return 15000\n",
      tests: [["precio_entrada(30, False)", "15000"], ["precio_entrada(20, True)", "7500"], ["precio_entrada(4, False)", "0"], ["precio_entrada(5, True)", "8000"], ["precio_entrada(17, True)", "8000"], ["precio_entrada(60, True)", "6000"], ["precio_entrada(59, True)", "7500"], ["precio_entrada(-1, False)", "-1"]] }
  );

  BANK.arr.push(
    { g: "r-caesar", kind: "py", q: "<b>Cifrado César.</b> Escribe <code>cifrar(texto, k)</code> que corra cada letra <b>k</b> posiciones en el alfabeto inglés (26 letras, sin ñ), dando la vuelta al final (z + 1 = a). Respeta mayúsculas y minúsculas. Lo que no sea letra (espacios, signos, números) se queda igual. <code>k</code> puede ser negativo o mayor que 26.<br>Ejemplo: <code>cifrar(\"Hola Mundo\", 3)</code> → <code>'Krod Pxqgr'</code>.",
      start: "def cifrar(texto, k):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    # tu código aquí\n    pass\n",
      sol: "def cifrar(texto, k):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    ABC = abc.upper()\n    resultado = \"\"\n    for c in texto:\n        if c in abc:\n            resultado += abc[(abc.index(c) + k) % 26]\n        elif c in ABC:\n            resultado += ABC[(ABC.index(c) + k) % 26]\n        else:\n            resultado += c\n    return resultado\n",
      tests: [["cifrar(\"abc\", 1)", "'bcd'"], ["cifrar(\"xyz\", 3)", "'abc'"], ["cifrar(\"Hola Mundo\", 3)", "'Krod Pxqgr'"], ["cifrar(\"ABC\", 26)", "'ABC'"], ["cifrar(\"abc\", -1)", "'zab'"], ["cifrar(\"hola, 2026!\", 1)", "'ipmb, 2026!'"], ["cifrar(\"\", 5)", "''"], ["cifrar(\"Zz\", 27)", "'Aa'"]] },
    { g: "r-caesar", kind: "py", q: "<b>Descifrar César.</b> Escribe <code>descifrar(texto, k)</code> que deshaga un cifrado César de <b>k</b> posiciones (correr cada letra k posiciones hacia <b>atrás</b>). Respeta mayúsculas; lo que no es letra queda igual.<br>Ejemplo: <code>descifrar(\"Krod\", 3)</code> → <code>'Hola'</code>.",
      start: "def descifrar(texto, k):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    # tu código aquí\n    pass\n",
      sol: "def descifrar(texto, k):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    ABC = abc.upper()\n    resultado = \"\"\n    for c in texto:\n        if c in abc:\n            resultado += abc[(abc.index(c) - k) % 26]\n        elif c in ABC:\n            resultado += ABC[(ABC.index(c) - k) % 26]\n        else:\n            resultado += c\n    return resultado\n",
      tests: [["descifrar(\"Krod\", 3)", "'Hola'"], ["descifrar(\"bcd\", 1)", "'abc'"], ["descifrar(\"abc\", 3)", "'xyz'"], ["descifrar(\"Krod Pxqgr!\", 3)", "'Hola Mundo!'"], ["descifrar(\"abc\", 52)", "'abc'"], ["descifrar(\"\", 4)", "''"], ["descifrar(\"zab\", -1)", "'abc'"]] },
    { g: "r-caesar", kind: "py", q: "<b>César sobre una lista.</b> Escribe <code>cifrar_lista(palabras, k)</code> que reciba una <b>lista</b> de palabras en minúsculas y devuelva una <b>lista nueva</b> con cada palabra cifrada k posiciones (dando la vuelta). La lista original no se modifica.<br>Ejemplo: <code>cifrar_lista([\"sol\", \"mar\"], 1)</code> → <code>['tpm', 'nbs']</code>.",
      start: "def cifrar_lista(palabras, k):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    # tu código aquí\n    pass\n",
      sol: "def cifrar_lista(palabras, k):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    nueva = []\n    for p in palabras:\n        cifrada = \"\"\n        for c in p:\n            if c in abc:\n                cifrada += abc[(abc.index(c) + k) % 26]\n            else:\n                cifrada += c\n        nueva.append(cifrada)\n    return nueva\n",
      tests: [["cifrar_lista([\"sol\", \"mar\"], 1)", "['tpm', 'nbs']"], ["cifrar_lista([], 4)", "[]"], ["cifrar_lista([\"zz\"], 2)", "['bb']"], ["cifrar_lista([\"abc\", \"\", \"xyz\"], 3)", "['def', '', 'abc']"], ["cifrar_lista([\"hola\"], 26)", "['hola']"]] },
    { g: "r-caesar", kind: "py", q: "<b>Encontrar la clave.</b> Escribe <code>clave(original, cifrado)</code>: ambos son palabras en minúsculas del mismo largo. Devuelve el número <b>k</b> (de 0 a 25) que convierte <code>original</code> en <code>cifrado</code> con César. Si ningún k sirve para TODAS las letras, devuelve <b>-1</b>. Si las palabras están vacías, devuelve 0.<br>Ejemplo: <code>clave(\"hola\", \"krod\")</code> → <code>3</code>.",
      start: "def clave(original, cifrado):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    # tu código aquí\n    pass\n",
      sol: "def clave(original, cifrado):\n    abc = \"abcdefghijklmnopqrstuvwxyz\"\n    if len(original) == 0:\n        return 0\n    k = (abc.index(cifrado[0]) - abc.index(original[0])) % 26\n    for i in range(len(original)):\n        if abc[(abc.index(original[i]) + k) % 26] != cifrado[i]:\n            return -1\n    return k\n",
      tests: [["clave(\"hola\", \"krod\")", "3"], ["clave(\"abc\", \"abc\")", "0"], ["clave(\"xyz\", \"abc\")", "3"], ["clave(\"ab\", \"bd\")", "-1"], ["clave(\"\", \"\")", "0"], ["clave(\"sol\", \"rnk\")", "25"]] }
  );

  var J = "<li><code>jugadores</code>(id, nombre, club, posicion, edad, goles, salario). Posiciones: 'Portero', 'Defensa', 'Volante', 'Delantero'. Clubes: 'Atlético Nacional', 'Millonarios', 'América de Cali', 'Junior', 'Santa Fe'. Un jugador tiene club NULL y salario NULL.</li>";
  var CHK = "SELECT * FROM jugadores ORDER BY id;";
  function T(g, q, sol, variants) { return { g: g, kind: "sql", tbl: "jugadores", schema: J, q: q + " <span class=\"small muted\">(Se revisa cómo queda la tabla <code>jugadores</code>, también con datos ocultos distintos.)</span>", start: g === "s-upd" ? "UPDATE jugadores\nSET \nWHERE ;\n" : "DELETE FROM jugadores\nWHERE ;\n", sol: sol, check: CHK, variants: variants }; }
  var NUEVO = function (id, nombre, club, pos, edad, goles, sal) { return "INSERT INTO jugadores VALUES (" + id + ",'" + nombre + "'," + (club ? "'" + club + "'" : "NULL") + ",'" + pos + "'," + edad + "," + goles + "," + (sal === null ? "NULL" : sal) + ");"; };
  var MOVER_IDS = "UPDATE jugadores SET id = id + 100;";

  BANK.sql.push(
    T("s-upd", "Suma <b>1 gol</b> a todos los jugadores del club <b>'Millonarios'</b>.",
      "UPDATE jugadores SET goles = goles + 1 WHERE club = 'Millonarios';",
      [NUEVO(13, "Nicolás Gómez", "Millonarios", "Defensa", 25, 0, 3500000) + MOVER_IDS, "DELETE FROM jugadores WHERE club = 'Millonarios';"]),
    T("s-upd", "El jugador <b>'Mateo Ríos'</b> se va al club <b>'Santa Fe'</b>. Actualiza su club.",
      "UPDATE jugadores SET club = 'Santa Fe' WHERE nombre = 'Mateo Ríos';",
      [MOVER_IDS, "DELETE FROM jugadores WHERE nombre = 'Mateo Ríos';"]),
    T("s-upd", "Aumenta un <b>10 %</b> el salario de los <b>delanteros</b> ('Delantero') del club <b>'Atlético Nacional'</b>. Los demás no cambian.",
      "UPDATE jugadores SET salario = salario * 1.1 WHERE club = 'Atlético Nacional' AND posicion = 'Delantero';",
      [NUEVO(13, "Jhon Mena", "Atlético Nacional", "Delantero", 21, 3, 4000000) + NUEVO(14, "Raúl Ortiz", "Atlético Nacional", "Defensa", 30, 1, 5000000), "DELETE FROM jugadores WHERE club = 'Atlético Nacional';"]),
    T("s-upd", "Los jugadores <b>sin club</b> (club vacío, NULL) pasan a tener club <b>'Libre'</b> y salario <b>0</b>.",
      "UPDATE jugadores SET club = 'Libre', salario = 0 WHERE club IS NULL;",
      [NUEVO(13, "Elkin Soto", null, "Volante", 32, 2, 1000000) + MOVER_IDS, "UPDATE jugadores SET club = 'Junior' WHERE club IS NULL;"]),
    T("s-upd", "Aumenta en <b>500000</b> el salario de los jugadores de <b>'Junior' o 'Santa Fe'</b> que tengan <b>30 años o más</b>.",
      "UPDATE jugadores SET salario = salario + 500000 WHERE club IN ('Junior', 'Santa Fe') AND edad >= 30;",
      [NUEVO(13, "Hugo Paz", "Junior", "Delantero", 34, 6, 6000000) + NUEVO(14, "Iván Celis", "Santa Fe", "Portero", 22, 0, 3000000), "DELETE FROM jugadores WHERE club = 'Santa Fe';"]),
    T("s-upd", "En toda la tabla, cambia la posición <b>'Volante'</b> por <b>'Mediocampista'</b>.",
      "UPDATE jugadores SET posicion = 'Mediocampista' WHERE posicion = 'Volante';",
      [NUEVO(13, "Jorge Vélez", "Millonarios", "Volante", 27, 2, 4200000), "DELETE FROM jugadores WHERE posicion = 'Volante';"]),
    T("s-upd", "El club <b>'Deportivo Cali'</b> les sube el salario a <b>8000000</b> a todos sus jugadores. (En la tabla de ejemplo no hay jugadores de ese club; en los casos ocultos sí.)",
      "UPDATE jugadores SET salario = 8000000 WHERE club = 'Deportivo Cali';",
      [NUEVO(13, "Teo Arias", "Deportivo Cali", "Defensa", 26, 1, 4000000) + NUEVO(14, "Leo Duque", "Deportivo Cali", "Volante", 29, 3, null), MOVER_IDS]),
    T("s-del", "Borra a los <b>porteros</b> ('Portero') que tienen <b>0 goles</b>.",
      "DELETE FROM jugadores WHERE posicion = 'Portero' AND goles = 0;",
      [NUEVO(13, "Camilo Vega", "Junior", "Portero", 28, 1, 3900000) + NUEVO(14, "Iván Celis", "Santa Fe", "Portero", 22, 0, 3000000) + MOVER_IDS, "UPDATE jugadores SET goles = 1 WHERE posicion = 'Portero';"]),
    T("s-del", "Borra a los jugadores del club <b>'América de Cali'</b> que tienen <b>más de 34 años</b>.",
      "DELETE FROM jugadores WHERE club = 'América de Cali' AND edad > 34;",
      [NUEVO(13, "Rubén Mesa", "América de Cali", "Volante", 34, 2, 4000000) + NUEVO(14, "Abel Niño", "Junior", "Defensa", 36, 0, 3000000), "DELETE FROM jugadores WHERE club = 'América de Cali';"]),
    T("s-del", "Borra a los jugadores de los clubes <b>'Junior'</b> y <b>'Santa Fe'</b>.",
      "DELETE FROM jugadores WHERE club = 'Junior' OR club = 'Santa Fe';",
      [NUEVO(13, "Hugo Paz", "Junior", "Delantero", 34, 6, 6000000) + MOVER_IDS, "DELETE FROM jugadores WHERE club = 'Junior';"]),
    T("s-del", "Borra a los jugadores del club <b>'Once Caldas'</b>. (Ojo: en la tabla de ejemplo no hay ninguno; en los casos ocultos sí.)",
      "DELETE FROM jugadores WHERE club = 'Once Caldas';",
      [NUEVO(13, "Andrés Pino", "Once Caldas", "Defensa", 24, 0, 3000000) + NUEVO(14, "Luis Pino", "Once Caldas", "Delantero", 27, 8, 5000000), MOVER_IDS]),
    T("s-del", "Borra a los jugadores cuyo <b>salario no está registrado</b> (NULL).",
      "DELETE FROM jugadores WHERE salario IS NULL;",
      [NUEVO(13, "Leo Duque", "Junior", "Volante", 29, 3, null) + MOVER_IDS, "UPDATE jugadores SET salario = 1000000 WHERE salario IS NULL;"]),
    T("s-del", "Borra a los jugadores <b>menores de 20 años</b> que <b>no han marcado goles o solo han marcado 1</b>.",
      "DELETE FROM jugadores WHERE edad < 20 AND goles <= 1;",
      [NUEVO(13, "Simón Gil", "Junior", "Defensa", 18, 0, 2000000) + NUEVO(14, "Tomás Gil", "Junior", "Delantero", 18, 5, 2000000), MOVER_IDS])
  );

  SQL_SETUP += "\nCREATE TABLE jugadores (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, club TEXT, posicion TEXT, edad INTEGER, goles INTEGER, salario REAL);\n" +
    "INSERT INTO jugadores VALUES (1,'Juan Pérez','Atlético Nacional','Delantero',27,12,8000000),(2,'Carlos Ruiz','Millonarios','Defensa',31,2,6500000),(3,'Andrés Mora','Millonarios','Delantero',24,9,7000000),(4,'Luis Cárdenas','América de Cali','Portero',35,0,5000000),(5,'Mateo Ríos','Junior','Volante',22,4,4500000),(6,'Diego Salas','Santa Fe','Delantero',33,15,9000000),(7,'Felipe Vargas','Atlético Nacional','Volante',29,5,6000000),(8,'Óscar Lima','América de Cali','Defensa',37,1,5500000),(9,'Kevin Rojas',NULL,'Delantero',26,7,NULL),(10,'Sergio Peña','Junior','Portero',30,0,4000000),(11,'Iván Torres','Santa Fe','Defensa',28,3,5200000),(12,'Pablo Gil','Millonarios','Volante',19,1,3000000);\n";
})();
if (typeof module !== "undefined") module.exports = { LESSONS: LESSONS, BANK: BANK, SQL_SETUP: SQL_SETUP };
