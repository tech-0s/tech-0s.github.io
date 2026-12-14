/* ============================================================
   CodeQuest — aprende a programar jugando
   Juego 100% front-end. El progreso se guarda en localStorage.
   ============================================================ */
'use strict';

/* ------------------------- CONTENIDO ------------------------- */

const WORLDS = [
  {
    id: 'variables',
    name: 'Valle de las Variables',
    icon: '🌱',
    color: '#3ddc97',
    tagline: 'Guarda datos en cajas con nombre y úsalos cuando quieras.',
    levels: [
      {
        title: 'La caja mágica',
        xp: 30,
        steps: [{
          type: 'quiz',
          prompt: '¿Qué es una variable?',
          options: [
            'Un espacio con nombre donde guardas un valor',
            'Un tipo de bucle que repite código',
            'Un error que aparece en la consola',
            'Una función para imprimir en pantalla'
          ],
          answer: 0,
          hint: 'Piensa en una caja etiquetada donde metes algo para usarlo después.',
          explain: 'Una variable es como una caja con nombre: guardas un valor y lo usas cuando quieras. Ejemplo: let vidas = 3;'
        }]
      },
      {
        title: 'Números y textos',
        xp: 30,
        steps: [{
          type: 'fill',
          prompt: 'Completa el código para guardar el número 3 en la variable vidas.',
          code: 'let vidas = ___;',
          chips: ['3', '"3"', 'true', 'console'],
          answer: '3',
          hint: 'Los números se escriben sin comillas. Las comillas son para textos.',
          explain: '3 es un número y "3" es un texto (string). Se parecen, pero no son lo mismo.'
        }]
      },
      {
        title: 'Tu primer saludo',
        xp: 35,
        steps: [{
          type: 'output',
          prompt: '¿Qué aparecerá en la consola?',
          code: `let nombre = "Byte";
console.log("Hola, " + nombre);`,
          options: ['Hola, Byte', 'Hola, nombre', 'Hola, "Byte"', 'Error: nombre no existe'],
          answer: 0,
          hint: 'El operador + junta textos, y nombre guarda el valor "Byte".',
          explain: 'La variable nombre vale "Byte", así que el + une "Hola, " con "Byte".'
        }]
      },
      {
        title: 'Suma de monedas',
        xp: 40,
        steps: [{
          type: 'order',
          prompt: 'Ordena las líneas para crear la variable, sumarle 10 monedas y mostrarla.',
          lines: [
            'let monedas = 5;',
            'monedas = monedas + 10;',
            'console.log(monedas);'
          ],
          hint: 'Primero creas la variable, después la actualizas y al final la muestras.',
          explain: 'Primero se declara, después se suma 10 (5 + 10 = 15) y por último se imprime 15.'
        }]
      },
      {
        title: 'El Guardián de los Tipos',
        boss: true,
        xp: 120,
        steps: [
          {
            type: 'quiz',
            prompt: '¿Qué devuelve typeof "42"?',
            options: ['"string"', '"number"', '"boolean"', '"undefined"'],
            answer: 0,
            hint: 'Fíjate en las comillas que rodean al 42.',
            explain: 'Todo lo que va entre comillas es un texto (string), aunque parezca un número.'
          },
          {
            type: 'output',
            prompt: '¿Qué se imprime en la consola?',
            code: 'console.log(2 + "2");',
            options: ['"22"', '4', '"4"', 'Error'],
            answer: 0,
            hint: 'Cuando uno de los dos es texto, el + pega en lugar de sumar.',
            explain: '2 es número y "2" es texto. JavaScript convierte el número a texto y los pega: "22".'
          },
          {
            type: 'fill',
            prompt: 'Completa el código para calcular el precio total.',
            code: `let precio = 10;
let cantidad = 3;
console.log(precio ___ cantidad);`,
            chips: ['*', '+', '"*"', '=='],
            answer: '*',
            hint: 'Quieres multiplicar el precio por la cantidad.',
            explain: 'Con * multiplicas: 10 * 3 = 30.'
          }
        ]
      }
    ]
  },
  {
    id: 'decisiones',
    name: 'Bosque de las Decisiones',
    icon: '🔀',
    color: '#ffb020',
    tagline: 'Haz que tu código elija caminos con if, else y comparaciones.',
    levels: [
      {
        title: 'El cruce del if',
        xp: 35,
        steps: [{
          type: 'quiz',
          prompt: '¿Para qué sirve un if?',
          options: [
            'Para ejecutar código solo si se cumple una condición',
            'Para repetir código muchas veces',
            'Para guardar datos en una lista',
            'Para crear una función'
          ],
          answer: 0,
          hint: 'La palabra if significa "si" en inglés.',
          explain: 'if evalúa una condición: si es verdadera, ejecuta el bloque que tiene entre llaves.'
        }]
      },
      {
        title: 'El camino alternativo',
        xp: 35,
        steps: [{
          type: 'fill',
          prompt: 'Completa el código para el caso en que la edad sea menor de 18.',
          code: `if (edad >= 18) {
  console.log("Puedes entrar");
} ___ {
  console.log("Aún no");
}`,
          chips: ['else', 'elif', 'end', 'then'],
          answer: 'else',
          hint: 'En JavaScript, el caso contrario se escribe con cuatro letras.',
          explain: 'else cubre el caso contrario: se ejecuta cuando la condición del if no se cumple.'
        }]
      },
      {
        title: '¿Pizza o siesta?',
        xp: 40,
        steps: [{
          type: 'output',
          prompt: '¿Qué se imprime?',
          code: `let hambre = true;
if (hambre) {
  console.log("🍕");
} else {
  console.log("😴");
}`,
          options: ['🍕', '😴', 'true', 'Nada'],
          answer: 0,
          hint: 'La variable hambre vale true, así que la condición se cumple.',
          explain: 'Como hambre es true, entra en el if e imprime 🍕. El else no se ejecuta.'
        }]
      },
      {
        title: 'Aprobado o suspenso',
        xp: 45,
        steps: [{
          type: 'order',
          prompt: 'Ordena el código para mostrar "Aprobado" si la nota es 5 o más.',
          lines: [
            'let nota = 7;',
            'if (nota >= 5) {',
            '  console.log("Aprobado");',
            '}'
          ],
          hint: 'La llave que cierra el bloque va al final.',
          explain: 'El bloque del if se abre con { y se cierra con }. Todo lo de dentro se ejecuta si la condición es verdadera.'
        }]
      },
      {
        title: 'La Esfinge Binaria',
        boss: true,
        xp: 150,
        steps: [
          {
            type: 'output',
            prompt: '¿Qué devuelve esta expresión?',
            code: 'console.log(10 > 3 && 2 > 5);',
            options: ['false', 'true', '10', 'Error'],
            answer: 0,
            hint: 'El operador && exige que las dos partes sean verdaderas.',
            explain: '10 > 3 es true, pero 2 > 5 es false. Con && el resultado es false.'
          },
          {
            type: 'quiz',
            prompt: '¿Cuál es el resultado de !true?',
            options: ['false', 'true', 'undefined', '0'],
            answer: 0,
            hint: 'El signo ! invierte el valor booleano.',
            explain: '! significa "no": invierte true a false y false a true.'
          },
          {
            type: 'fill',
            prompt: 'Completa para exigir que se cumplan las dos condiciones.',
            code: 'if (usuario === "admin" ___ clave === "1234") {',
            chips: ['&&', '||', '!', '='],
            answer: '&&',
            hint: 'Quieres decir "esto Y lo otro".',
            explain: '&& significa "y": ambas condiciones deben ser verdaderas para entrar.'
          }
        ]
      }
    ]
  },
  {
    id: 'bucles',
    name: 'Cañón de los Bucles',
    icon: '🔁',
    color: '#7c9cff',
    tagline: 'Repite tareas sin escribir lo mismo mil veces.',
    levels: [
      {
        title: 'La noria del for',
        xp: 40,
        steps: [{
          type: 'quiz',
          prompt: '¿Cuántas veces se ejecuta el bloque de este bucle?',
          code: `for (let i = 0; i < 3; i++) {
  // ...
}`,
          options: ['3 veces', '2 veces', '4 veces', 'Infinitas veces'],
          answer: 0,
          hint: 'i empieza en 0 y el bucle sigue mientras i sea menor que 3.',
          explain: 'i toma los valores 0, 1 y 2. Son tres vueltas; cuando llega a 3, la condición falla.'
        }]
      },
      {
        title: 'Contador saltarín',
        xp: 40,
        steps: [{
          type: 'fill',
          prompt: 'Completa el bucle para imprimir los números del 1 al 5.',
          code: `for (let i = 1; i <= 5; i++) {
  console.log(___);
}`,
          chips: ['i', '5', 'i++', 'for'],
          answer: 'i',
          hint: 'Dentro del bucle quieres mostrar el valor que cambia en cada vuelta.',
          explain: 'i es el contador: vale 1, luego 2, 3, 4 y 5. Se imprime cada valor.'
        }]
      },
      {
        title: 'La suma secreta',
        xp: 45,
        steps: [{
          type: 'output',
          prompt: '¿Qué número se imprime?',
          code: `let suma = 0;
for (let i = 1; i <= 4; i++) {
  suma += i;
}
console.log(suma);`,
          options: ['10', '4', '6', '1234'],
          answer: 0,
          hint: 'suma += i es lo mismo que suma = suma + i. Ve acumulando.',
          explain: 'Se suman 1 + 2 + 3 + 4 = 10. El acumulador guarda el total.'
        }]
      },
      {
        title: 'Cuenta atrás',
        xp: 45,
        steps: [{
          type: 'order',
          prompt: 'Ordena el while para una cuenta atrás desde 3 hasta 1.',
          lines: [
            'let n = 3;',
            'while (n > 0) {',
            '  console.log(n);',
            '  n--;',
            '}'
          ],
          hint: 'Si no restas a n, el bucle nunca termina.',
          explain: 'Mientras n sea mayor que 0 se imprime y se resta 1. Al llegar a 0, el bucle para.'
        }]
      },
      {
        title: 'El Dragón Infinito',
        boss: true,
        xp: 170,
        steps: [
          {
            type: 'quiz',
            prompt: '¿Qué evita que un bucle while se vuelva infinito?',
            options: [
              'Actualizar la condición dentro del bucle',
              'Usar console.log en cada vuelta',
              'Poner el código entre llaves',
              'Declarar una variable antes'
            ],
            answer: 0,
            hint: 'Algo debe cambiar para que la condición deje de ser verdadera.',
            explain: 'Si la condición nunca cambia, el bucle se repite para siempre. Hay que modificarla dentro.'
          },
          {
            type: 'output',
            prompt: '¿Qué imprime este bucle?',
            code: `for (let i = 0; i < 3; i++) {
  console.log(i * 2);
}`,
            options: ['0 2 4', '2 4 6', '0 1 2', '1 2 3'],
            answer: 0,
            hint: 'Multiplica cada valor del contador por 2.',
            explain: 'i vale 0, 1 y 2. Al multiplicar por 2 se imprime 0, 2 y 4.'
          },
          {
            type: 'fill',
            prompt: 'Completa el while para que avance y no sea infinito.',
            code: `let i = 0;
while (i < 3) {
  console.log(i);
  i___;
}`,
            chips: ['++', '--', '+1', '=+'],
            answer: '++',
            hint: 'Quieres aumentar i en 1 en cada vuelta.',
            explain: 'i++ suma 1 a i. Así el contador avanza: 0, 1, 2 y luego el bucle termina.'
          }
        ]
      }
    ]
  },
  {
    id: 'funciones',
    name: 'Torre de las Funciones',
    icon: '⚙️',
    color: '#ff6b9d',
    tagline: 'Crea tus propias herramientas y reutiliza código.',
    levels: [
      {
        title: 'El poder del return',
        xp: 45,
        steps: [{
          type: 'quiz',
          prompt: '¿Qué hace return dentro de una función?',
          options: [
            'Devuelve un valor y termina la función',
            'Imprime el valor en la consola',
            'Repite la función otra vez',
            'Borra la variable'
          ],
          answer: 0,
          hint: 'return significa "devolver" en inglés.',
          explain: 'return entrega el resultado a quien llamó a la función y corta su ejecución.'
        }]
      },
      {
        title: 'Saludo a medida',
        xp: 45,
        steps: [{
          type: 'fill',
          prompt: 'Completa la función para que salude usando el parámetro.',
          code: `function saludar(nombre) {
  return "Hola " + ___;
}`,
          chips: ['nombre', '"nombre"', 'saludar', 'return'],
          answer: 'nombre',
          hint: 'Dentro de la función, nombre es la variable que recibes.',
          explain: 'El parámetro nombre guarda el valor que pasas al llamar: saludar("Byte") devuelve "Hola Byte".'
        }]
      },
      {
        title: 'La máquina del doble',
        xp: 50,
        steps: [{
          type: 'output',
          prompt: '¿Qué se imprime?',
          code: `function doble(n) {
  return n * 2;
}
console.log(doble(5));`,
          options: ['10', '5', '25', 'Error'],
          answer: 0,
          hint: 'La función recibe 5 y lo multiplica por 2.',
          explain: 'doble(5) devuelve 5 * 2 = 10, y console.log lo muestra.'
        }]
      },
      {
        title: 'Calculadora de áreas',
        xp: 50,
        steps: [{
          type: 'order',
          prompt: 'Ordena la función y su llamada para calcular el área.',
          lines: [
            'function area(base, alto) {',
            '  return base * alto;',
            '}',
            'console.log(area(3, 4));'
          ],
          hint: 'Primero se define la función y después se usa.',
          explain: 'Se define area con dos parámetros y luego se llama con 3 y 4: devuelve 12.'
        }]
      },
      {
        title: 'El Arquitecto',
        boss: true,
        xp: 190,
        steps: [
          {
            type: 'quiz',
            prompt: 'En function sumar(a, b), ¿qué es a?',
            options: ['Un parámetro', 'Un argumento', 'Una variable global', 'Un return'],
            answer: 0,
            hint: 'Los nombres que aparecen en la definición reciben un nombre técnico.',
            explain: 'a es un parámetro (el nombre en la definición). El argumento es el valor real que pasas al llamar, por ejemplo sumar(2, 3).'
          },
          {
            type: 'fill',
            prompt: 'Completa la arrow function que calcula el cuadrado.',
            code: 'const cuadrado = (n) ___ n * n;',
            chips: ['=>', '->', '=', ':'],
            answer: '=>',
            hint: 'Una función flecha se escribe con una flecha formada por = y >.',
            explain: 'La sintaxis es (parámetros) => expresión. cuadrado(4) devuelve 16.'
          },
          {
            type: 'output',
            prompt: '¿Qué se imprime?',
            code: `const suma = (a, b = 10) => a + b;
console.log(suma(5));`,
            options: ['15', '5', 'NaN', 'Error'],
            answer: 0,
            hint: 'Si no pasas el segundo argumento, se usa su valor por defecto.',
            explain: 'b vale 10 por defecto, así que suma(5) calcula 5 + 10 = 15.'
          }
        ]
      }
    ]
  },
  {
    id: 'listas',
    name: 'Cofres de las Listas',
    icon: '📦',
    color: '#b07bff',
    tagline: 'Guarda muchos valores juntos y recórrelos como un experto.',
    levels: [
      {
        title: 'El primer índice',
        xp: 50,
        steps: [{
          type: 'quiz',
          prompt: '¿En qué índice empieza un array en JavaScript?',
          options: ['0', '1', '-1', 'Depende del array'],
          answer: 0,
          hint: 'No es el número que usarías al contar en voz alta.',
          explain: 'El primer elemento está en el índice 0, el segundo en el 1, y así sucesivamente.'
        }]
      },
      {
        title: 'Abre el cofre',
        xp: 50,
        steps: [{
          type: 'fill',
          prompt: 'Completa para mostrar el primer color de la lista.',
          code: `let colores = ["rojo", "verde", "azul"];
console.log(colores.___);`,
          chips: ['0', '1', '3', 'length'],
          answer: '0',
          hint: 'El primer elemento vive en el índice 0.',
          explain: 'colores[0] es "rojo". El índice 1 sería "verde" y el 2 "azul".'
        }]
      },
      {
        title: 'La cesta crece',
        xp: 55,
        steps: [{
          type: 'output',
          prompt: '¿Qué número se imprime?',
          code: `let frutas = ["🍎", "🍌"];
frutas.push("🍇");
console.log(frutas.length);`,
          options: ['3', '2', '5', 'Error'],
          answer: 0,
          hint: 'push añade un elemento al final de la lista.',
          explain: 'La lista empieza con 2 frutas y push añade una más. Ahora length vale 3.'
        }]
      },
      {
        title: 'Recorre el cofre',
        xp: 55,
        steps: [{
          type: 'order',
          prompt: 'Ordena el código para imprimir todos los números de la lista.',
          lines: [
            'let nums = [1, 2, 3];',
            'for (let i = 0; i < nums.length; i++) {',
            '  console.log(nums[i]);',
            '}'
          ],
          hint: 'El bucle debe usar la longitud de la lista como límite.',
          explain: 'nums.length vale 3, así que i recorre 0, 1 y 2, imprimiendo 1, 2 y 3.'
        }]
      },
      {
        title: 'La Reina de los Datos',
        boss: true,
        xp: 210,
        steps: [
          {
            type: 'output',
            prompt: '¿Qué se imprime?',
            code: `const nums = [10, 20, 30];
console.log(nums[1]);`,
            options: ['20', '10', '30', 'undefined'],
            answer: 0,
            hint: 'El índice 1 es el segundo elemento.',
            explain: 'En [10, 20, 30], el índice 0 es 10 y el índice 1 es 20.'
          },
          {
            type: 'quiz',
            prompt: '¿Qué hace el método .push()?',
            options: [
              'Añade un elemento al final de la lista',
              'Quita el último elemento',
              'Ordena la lista',
              'Cuenta cuántos elementos hay'
            ],
            answer: 0,
            hint: 'Piensa en empujar algo hacia dentro de la lista.',
            explain: 'push añade un elemento al final y devuelve la nueva longitud. Para contar se usa length.'
          },
          {
            type: 'fill',
            prompt: 'Completa para acceder al último elemento sin escribir 2.',
            code: `const nums = [5, 8, 12];
console.log(nums[nums.___ - 1]);`,
            chips: ['length', '0', 'push', 'index'],
            answer: 'length',
            hint: 'El último índice siempre es la longitud menos 1.',
            explain: 'nums.length vale 3, así que nums[3 - 1] es nums[2] = 12.'
          }
        ]
      }
    ]
  },
  {
    id: 'trono',
    name: 'Sala del Trono',
    icon: '👑',
    color: '#ffd166',
    tagline: 'El desafío de JavaScript: todo lo aprendido en un solo combate.',
    levels: [
      {
        title: 'El Trono del Código',
        boss: true,
        xp: 300,
        steps: [
          {
            type: 'output',
            prompt: 'Último acertijo. ¿Qué se imprime?',
            code: 'console.log("3" + 3 + 3);',
            options: ['"333"', '9', '"33"', 'Error'],
            answer: 0,
            hint: 'Se evalúa de izquierda a derecha y el primer valor es un texto.',
            explain: '"3" + 3 da "33" (texto). Después "33" + 3 da "333". El + concatena porque hay un string.'
          },
          {
            type: 'fill',
            prompt: 'Completa la función que dice si un número es par.',
            code: `function esPar(n) {
  return n ___ 2 === 0;
}`,
            chips: ['%', '/', '*', '+'],
            answer: '%',
            hint: 'Necesitas el resto de una división.',
            explain: 'El operador % devuelve el resto. Si n % 2 es 0, el número es par.'
          },
          {
            type: 'order',
            prompt: 'Ordena el código para sumar los números del 1 al 3 y mostrarlo.',
            lines: [
              'let total = 0;',
              'for (let i = 1; i <= 3; i++) {',
              '  total += i;',
              '}',
              'console.log(total);'
            ],
            hint: 'Primero el acumulador, después el bucle y al final la impresión.',
            explain: 'Se acumula 1 + 2 + 3 = 6 y se imprime al terminar el bucle.'
          },
          {
            type: 'quiz',
            prompt: '¿Qué estructura usarías para repetir hasta que el usuario acierte?',
            options: ['while', 'if', 'return', 'const'],
            answer: 0,
            hint: 'Necesitas un bucle cuya condición se compruebe una y otra vez.',
            explain: 'while repite mientras la condición sea verdadera. Ideal para "sigue intentándolo hasta que acierte".'
          }
        ]
      }
    ]
  },
  {
    id: 'python',
    name: 'Isla de Python',
    icon: '🐍',
    color: '#ffd43b',
    tagline: 'Las mismas ideas, otro lenguaje. Bienvenido a Python.',
    levels: [
      {
        title: 'Hola, pitón',
        xp: 50,
        steps: [{
          type: 'output',
          prompt: '¿Qué se imprime en la consola?',
          code: 'print("Hola, mundo")',
          options: ['Hola, mundo', 'print("Hola, mundo")', 'Hola mundo', 'Error de sintaxis'],
          answer: 0,
          hint: 'print() muestra por pantalla lo que hay dentro de los paréntesis.',
          explain: 'En Python se imprime con print(). Los textos van entre comillas, pero las comillas no se muestran.'
        }]
      },
      {
        title: 'Variables sin llaves',
        xp: 50,
        steps: [{
          type: 'fill',
          prompt: 'Completa para guardar el texto "Byte" en la variable nombre.',
          code: 'nombre = ___',
          chips: ['"Byte"', 'Byte', 'print', ';'],
          answer: '"Byte"',
          hint: 'En Python los textos también necesitan comillas.',
          explain: 'nombre = "Byte" guarda un string. En Python no hace falta poner punto y coma al final.'
        }]
      },
      {
        title: 'El camino del elif',
        xp: 55,
        steps: [{
          type: 'fill',
          prompt: 'Completa la cadena de condiciones.',
          code: `nota = 7
if nota >= 9:
    print("Excelente")
___ nota >= 5:
    print("Aprobado")
else:
    print("Suspenso")`,
          chips: ['elif', 'else if', 'elseif', 'if else'],
          answer: 'elif',
          hint: 'Python usa una palabra corta para "si no, si...".',
          explain: 'elif significa "else if". Python no usa llaves: los bloques se marcan con indentación.'
        }]
      },
      {
        title: 'El poder de range',
        xp: 55,
        steps: [{
          type: 'output',
          prompt: '¿Qué números se imprimen?',
          code: `for i in range(3):
    print(i)`,
          options: ['0 1 2', '1 2 3', '0 1 2 3', '3'],
          answer: 0,
          hint: 'range(3) empieza en 0 y se detiene antes de 3.',
          explain: 'range(3) genera 0, 1 y 2. El 3 no se incluye.'
        }]
      },
      {
        title: 'La Serpiente Pitón',
        boss: true,
        xp: 240,
        steps: [
          {
            type: 'quiz',
            prompt: '¿Qué usa Python para saber qué líneas forman un bloque de código?',
            options: ['La indentación (espacios al principio)', 'Las llaves { }', 'La palabra end', 'Los punto y coma'],
            answer: 0,
            hint: 'Mira los dos puntos y los espacios al inicio de las líneas.',
            explain: 'Python usa la indentación. Las líneas con el mismo sangrado pertenecen al mismo bloque.'
          },
          {
            type: 'output',
            prompt: '¿Qué se imprime?',
            code: 'print(2 ** 3)',
            options: ['8', '6', '9', '23'],
            answer: 0,
            hint: '** es el operador de potencia.',
            explain: '2 ** 3 significa 2 elevado a 3 = 8.'
          },
          {
            type: 'output',
            prompt: '¿Y aquí?',
            code: 'print("3" + "3")',
            options: ['33', '6', '"33"', 'Error'],
            answer: 0,
            hint: 'Los dos son textos, así que se pegan.',
            explain: 'En Python, + entre dos strings concatena: "3" + "3" = "33".'
          },
          {
            type: 'fill',
            prompt: 'Completa el bucle para repetir 4 veces.',
            code: `for i in ___(4):
    print(i)`,
            chips: ['range', 'len', 'loop', 'repeat'],
            answer: 'range',
            hint: 'Es la función que genera una secuencia de números.',
            explain: 'range(4) produce 0, 1, 2 y 3: cuatro repeticiones.'
          }
        ]
      }
    ]
  }
];

const ACHIEVEMENTS = [
  { id: 'first', icon: '🐣', name: 'Primer paso', desc: 'Completa tu primer nivel', test: () => clearedCount() >= 1 },
  { id: 'boss1', icon: '🛡️', name: 'Cazador de jefes', desc: 'Derrota al guardián del primer mundo', test: () => bossCleared(0) },
  { id: 'streak5', icon: '🔥', name: 'En racha', desc: 'Acierta 5 retos seguidos', test: () => save.bestStreak >= 5 },
  { id: 'stars10', icon: '⭐', name: 'Coleccionista', desc: 'Reúne 10 estrellas', test: () => totalStars() >= 10 },
  { id: 'stars30', icon: '🌟', name: 'Constelación', desc: 'Reúne 30 estrellas', test: () => totalStars() >= 30 },
  { id: 'perfect5', icon: '💎', name: 'Perfeccionista', desc: 'Consigue 3 estrellas en 5 niveles', test: () => Object.values(save.stars).filter(s => s === 3).length >= 5 },
  { id: 'half', icon: '🚀', name: 'A mitad de camino', desc: 'Completa 13 niveles', test: () => clearedCount() >= 13 },
  { id: 'python', icon: '🐍', name: 'Domador de serpientes', desc: 'Derrota a la Serpiente Pitón', test: () => bossCleared(6) },
  { id: 'legend', icon: '🏆', name: 'Leyenda del código', desc: 'Completa todos los niveles', test: () => allCleared() }
];

/* ------------------------- ESTADO ------------------------- */

const SAVE_KEY = 'codequest.save.v1';
const DEFAULT_SAVE = { xp: 0, stars: {}, bestStreak: 0, sound: true, achievements: [] };

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { ...DEFAULT_SAVE, stars: {}, achievements: [] };
    const data = JSON.parse(raw);
    return {
      ...DEFAULT_SAVE,
      ...data,
      stars: data.stars && typeof data.stars === 'object' ? data.stars : {},
      achievements: Array.isArray(data.achievements) ? data.achievements : [],
      xp: Number(data.xp) || 0,
      bestStreak: Number(data.bestStreak) || 0
    };
  } catch (e) {
    return { ...DEFAULT_SAVE, stars: {}, achievements: [] };
  }
}

let save = loadSave();
let session = { streak: 0 };
let run = null;

/* ------------------------- UTILIDADES ------------------------- */

const $ = (sel, root = document) => root.querySelector(sel);
const overlay = $('#overlay');
const modal = $('#modal');
const worldsEl = $('#worlds');

const keyOf = (w, l) => `${w}:${l}`;
const starsFor = (w, l) => save.stars[keyOf(w, l)] || 0;
const isCleared = (w, l) => starsFor(w, l) > 0;
const stepXP = (level) => Math.max(5, Math.round(level.xp / level.steps.length / 5) * 5);
const totalStars = () => Object.values(save.stars).reduce((a, b) => a + (Number(b) || 0), 0);
const maxStars = () => WORLDS.reduce((n, w) => n + w.levels.length * 3, 0);
const clearedCount = () => Object.keys(save.stars).filter(k => save.stars[k] > 0).length;
const totalLevels = () => WORLDS.reduce((n, w) => n + w.levels.length, 0);
const worldUnlocked = (i) => i === 0 || isCleared(i - 1, WORLDS[i - 1].levels.length - 1);
const bossCleared = (i) => isCleared(i, WORLDS[i].levels.length - 1);
const levelUnlocked = (w, l) => worldUnlocked(w) && (l === 0 || isCleared(w, l - 1));
const allCleared = () => WORLDS.every((w, wi) => w.levels.every((_, li) => isCleared(wi, li)));

function nextPlayable() {
  for (let wi = 0; wi < WORLDS.length; wi++) {
    if (!worldUnlocked(wi)) continue;
    for (let li = 0; li < WORLDS[wi].levels.length; li++) {
      if (levelUnlocked(wi, li) && !isCleared(wi, li)) return { w: wi, l: li };
    }
  }
  return null;
}

function levelInfo(xp) {
  const need = 200;
  return { level: Math.floor(xp / need) + 1, need, current: xp % need, pct: ((xp % need) / need) * 100 };
}

function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* modo privado */ }
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const KEYWORDS = 'let|const|var|function|return|if|else|for|while|of|in|new|true|false|null|undefined|typeof|break|continue|def|elif|not|and|or|is|None|True|False|pass|import|from|as|lambda|try|except|finally|with|class|yield|global|assert|del|raise|async|await';

function highlight(code) {
  const re = new RegExp(
    '(#[^\\n]*|\\/\\/[^\\n]*|"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|`(?:[^`\\\\]|\\\\.)*`|\\b(?:' + KEYWORDS + ')\\b|\\b\\d+(?:\\.\\d+)?\\b)',
    'g'
  );
  let out = '';
  let last = 0;
  let m;
  while ((m = re.exec(code)) !== null) {
    out += esc(code.slice(last, m.index));
    const tok = m[0];
    let cls = 'tok-kw';
    if (tok.startsWith('//') || tok.startsWith('#')) cls = 'tok-com';
    else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) cls = 'tok-str';
    else if (/^\d/.test(tok)) cls = 'tok-num';
    out += `<span class="${cls}">${esc(tok)}</span>`;
    last = m.index + tok.length;
  }
  return out + esc(code.slice(last));
}

function codeWithBlank(code, value) {
  return code.split('___').map(highlight).join(
    `<span class="blank ${value ? 'filled' : ''}">${value ? esc(value) : '?'}</span>`
  );
}

function heartsHTML() {
  return [0, 1, 2].map(i => `<span aria-hidden="true">${i < run.hearts ? '❤️' : '🖤'}</span>`).join('');
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ------------------------- SONIDO ------------------------- */

let audioCtx = null;

function ensureAudio() {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}

function tone(freq, delay, dur, type, vol, slideTo) {
  const ac = ensureAudio();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol || 0.05, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.04);
}

function sfx(name) {
  if (!save.sound) return;
  try {
    if (name === 'correct') {
      tone(523.25, 0, 0.12, 'triangle', 0.05);
      tone(659.25, 0.07, 0.12, 'triangle', 0.05);
      tone(783.99, 0.14, 0.2, 'triangle', 0.05);
    } else if (name === 'wrong') {
      tone(196, 0, 0.22, 'sawtooth', 0.045, 130);
    } else if (name === 'level') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle', 0.05));
    } else if (name === 'achievement') {
      tone(880, 0, 0.1, 'sine', 0.045);
      tone(1174.66, 0.09, 0.18, 'sine', 0.045);
    } else {
      tone(420, 0, 0.04, 'square', 0.018);
    }
  } catch (e) { /* sin audio */ }
}

/* ------------------------- TOASTS ------------------------- */

function toast(html, kind) {
  const box = document.createElement('div');
  box.className = 'toast' + (kind ? ' ' + kind : '');
  box.innerHTML = html;
  $('#toasts').appendChild(box);
  setTimeout(() => {
    box.classList.add('out');
    setTimeout(() => box.remove(), 260);
  }, 3800);
}

/* ------------------------- CONFUSI ------------------------- */

const confettiCanvas = $('#confetti');
const confettiCtx = confettiCanvas.getContext('2d');
let particles = [];
let confettiRAF = null;

function sizeConfetti() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', sizeConfetti);
sizeConfetti();

function confetti(amount) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#3ddc97', '#38e1ff', '#b07bff', '#ffb020', '#ff6b9d', '#ffffff'];
  const n = amount || 100;
  for (let i = 0; i < n; i++) {
    particles.push({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 320,
      y: window.innerHeight * 0.34,
      vx: (Math.random() - 0.5) * 11,
      vy: Math.random() * -9 - 2,
      g: 0.32,
      s: 4 + Math.random() * 7,
      c: colors[Math.floor(Math.random() * colors.length)],
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.32,
      life: 0,
      max: 130 + Math.random() * 70
    });
  }
  if (!confettiRAF) confettiRAF = requestAnimationFrame(loopConfetti);
}

function clearConfetti() {
  particles = [];
  if (confettiRAF) {
    cancelAnimationFrame(confettiRAF);
    confettiRAF = null;
  }
  confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
}

function loopConfetti() {
  confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.life < p.max && p.y < window.innerHeight + 60);
  particles.forEach(p => {
    p.life++;
    p.vy += p.g;
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.99;
    p.r += p.vr;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.r);
    confettiCtx.globalAlpha = Math.max(0, 1 - p.life / p.max);
    confettiCtx.fillStyle = p.c;
    confettiCtx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.62);
    confettiCtx.restore();
  });
  if (particles.length) {
    confettiRAF = requestAnimationFrame(loopConfetti);
  } else {
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiRAF = null;
  }
}

/* ------------------------- PINTADO GENERAL ------------------------- */

function renderHUD() {
  const info = levelInfo(save.xp);
  $('#playerLevel').textContent = info.level;
  $('#xpFill').style.width = info.pct + '%';
  $('#xpText').textContent = info.current + ' / ' + info.need + ' XP';
  $('#streakVal').textContent = session.streak;
  $('#streakPill').classList.toggle('hot', session.streak > 0);
  $('#statStars').textContent = totalStars();
  $('#statLevels').textContent = clearedCount();
  $('#statStreak').textContent = Math.max(save.bestStreak, session.streak);
  const sound = $('#soundBtn');
  sound.textContent = save.sound ? '🔊' : '🔇';
  sound.setAttribute('aria-pressed', String(save.sound));
  const next = nextPlayable();
  $('#continueBtn').textContent = next ? '▸ Continuar aventura' : (allCleared() ? '🏆 Ver mis logros' : '▸ Continuar aventura');
}

function starRow(n, cls) {
  return [0, 1, 2].map(i => `<span class="${i < n ? 'on' : ''}">★</span>`).join('');
}

function renderMap() {
  const nxt = nextPlayable();
  worldsEl.innerHTML = WORLDS.map((world, wi) => {
    const unlocked = worldUnlocked(wi);
    const done = world.levels.filter((_, li) => isCleared(wi, li)).length;
    const wStars = world.levels.reduce((s, _, li) => s + starsFor(wi, li), 0);
    const lastIdx = world.levels.length - 1;

    const nodes = world.levels.map((level, li) => {
      const stars = starsFor(wi, li);
      const open = unlocked && levelUnlocked(wi, li);
      const isNext = nxt && nxt.w === wi && nxt.l === li;
      const cls = ['node'];
      if (stars > 0) cls.push('done');
      if (!open) cls.push('locked');
      if (isNext) cls.push('current');
      if (li === lastIdx) cls.push('boss');
      let orb;
      if (!open) orb = '🔒';
      else if (li === lastIdx) orb = '👑';
      else if (stars > 0) orb = '✓';
      else orb = String(li + 1);
      const label = `${world.name}, nivel ${li + 1}: ${level.title}${level.boss ? ' (jefe)' : ''}${stars ? `, ${stars} estrellas` : ''}`;
      return `<button class="${cls.join(' ')}" type="button" style="--c:${world.color}"
        data-w="${wi}" data-l="${li}" ${open ? '' : 'aria-disabled="true"'}
        aria-label="${esc(label)}">
        <span class="orb" aria-hidden="true">${orb}</span>
        <span class="node-title">${esc(level.title)}</span>
        <span class="node-stars" aria-hidden="true">${starRow(stars)}</span>
      </button>`;
    }).join('');

    return `<section class="world ${unlocked ? '' : 'locked'}" style="--c:${world.color}">
      <div class="world-head">
        <div class="world-ico" aria-hidden="true">${world.icon}</div>
        <div class="world-txt">
          <h3>${esc(world.name)} <span class="world-num">Mundo ${wi + 1}</span></h3>
          <p>${esc(world.tagline)}</p>
        </div>
        <div class="world-meta">${unlocked ? `${done}/${world.levels.length} niveles · ⭐ ${wStars}/${world.levels.length * 3}` : '🔒 Bloqueado'}</div>
      </div>
      <div class="path">${nodes}</div>
    </section>`;
  }).join('');
}

function renderAchievements() {
  const on = new Set(save.achievements);
  const count = ACHIEVEMENTS.filter(a => on.has(a.id)).length;
  $('#achCount').textContent = `${count} de ${ACHIEVEMENTS.length} desbloqueados`;
  $('#achGrid').innerHTML = ACHIEVEMENTS.map(a => `
    <article class="ach-card ${on.has(a.id) ? 'on' : ''}">
      <span class="ach-ico" aria-hidden="true">${on.has(a.id) ? a.icon : '🔒'}</span>
      <div><h4>${esc(a.name)}</h4><p>${esc(a.desc)}</p></div>
    </article>`).join('');
}

function renderAll() {
  renderHUD();
  renderMap();
  renderAchievements();
}

/* ------------------------- LOGROS ------------------------- */

function checkAchievements() {
  const newOnes = [];
  ACHIEVEMENTS.forEach(a => {
    if (!save.achievements.includes(a.id) && a.test()) {
      save.achievements.push(a.id);
      newOnes.push(a);
    }
  });
  if (newOnes.length) {
    persist();
    renderAchievements();
    newOnes.forEach((a, i) => {
      setTimeout(() => {
        toast(`<b>${a.icon} ${esc(a.name)}</b><br><span>${esc(a.desc)}</span>`, 'achievement');
        sfx('achievement');
      }, 500 + i * 900);
    });
  }
}

/* ------------------------- RETOS ------------------------- */

function currentStep() {
  return run ? run.level.steps[run.step] : null;
}

function openLevel(wi, li) {
  if (!levelUnlocked(wi, li)) {
    if (!worldUnlocked(wi)) toast('🔒 Derrota al jefe del mundo anterior para abrir este mundo.');
    else toast('🔒 Completa el nivel anterior primero.');
    return;
  }
  const level = WORLDS[wi].levels[li];
  clearConfetti();
  run = {
    wi, li, level, step: 0,
    hearts: 3,
    mistakes: 0,
    hintUsed: false,
    hintShown: false,
    xpEarned: 0,
    answered: false,
    done: false,
    selection: null,
    picked: [],
    pool: []
  };
  resetStepState();
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  sfx('click');
  renderStep();
  setTimeout(() => modal.focus(), 80);
}

function resetStepState() {
  const s = currentStep();
  run.answered = false;
  run.selection = null;
  run.hintShown = false;
  if (s && s.type === 'order') {
    run.picked = [];
    let pool = shuffle(s.lines.map((_, i) => i));
    if (s.lines.length > 1 && pool.every((idx, i) => idx === i)) pool = pool.reverse();
    run.pool = pool;
  } else {
    run.picked = [];
    run.pool = [];
  }
}

function closeLevel(force) {
  if (!run) return;
  if (!force && !run.done) {
    if (!window.confirm('¿Salir del reto? Perderás el progreso de este intento.')) return;
  }
  run = null;
  clearConfetti();
  overlay.classList.remove('show');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  const focusTarget = document.getElementById('continueBtn');
  if (focusTarget) focusTarget.focus({ preventScroll: true });
}

function renderStep() {
  if (!run) return;
  const { wi, level, step } = run;
  const world = WORLDS[wi];
  const s = level.steps[step];
  const total = level.steps.length;
  const last = step === total - 1;
  const locked = run.answered;

  let challenge = '';
  if (s.type === 'quiz' || s.type === 'output') {
    const codeBlock = s.code ? `<div class="code">${highlight(s.code)}</div>` : '';
    challenge = codeBlock + `<div class="options" role="group" aria-label="Opciones de respuesta">
      ${s.options.map((opt, i) => `<button class="option" type="button" data-opt="${i}" ${locked ? 'disabled' : ''}>
        <span class="key" aria-hidden="true">${i + 1}</span><span>${esc(opt)}</span>
      </button>`).join('')}
    </div>`;
  } else if (s.type === 'fill') {
    challenge = `<div class="code code-fill">${codeWithBlank(s.code, run.selection)}</div>
      <div class="chips" role="group" aria-label="Piezas para completar">
        ${s.chips.map(ch => `<button class="chip ${run.selection === ch ? 'sel' : ''}" type="button" data-chip="${esc(ch)}" ${locked ? 'disabled' : ''}>${esc(ch)}</button>`).join('')}
      </div>
      <div class="m-actions">
        <button class="btn btn-primary" id="checkBtn" type="button" ${run.selection && !locked ? '' : 'disabled'}>Comprobar ✓</button>
      </div>`;
  } else if (s.type === 'order') {
    const picked = run.picked;
    const pool = run.pool;
    challenge = `<div class="order-grid">
      <div class="order-col">
        <p class="mini-label">Tu código</p>
        <div class="order-list">
          ${picked.length ? picked.map((idx, pos) => `<button class="order-line picked" type="button" data-picked="${idx}" ${locked ? 'disabled' : ''}>
            <span class="ln">${pos + 1}</span><span class="ln-code">${esc(s.lines[idx])}</span>
          </button>`).join('') : '<div class="order-empty">Haz clic en las líneas de abajo para montar el código 👇</div>'}
        </div>
      </div>
      <div class="order-col">
        <p class="mini-label">Líneas sueltas</p>
        <div class="order-list">
          ${pool.length ? pool.map(idx => `<button class="order-line" type="button" data-pool="${idx}" ${locked ? 'disabled' : ''}>
            <span class="ln">+</span><span class="ln-code">${esc(s.lines[idx])}</span>
          </button>`).join('') : '<div class="order-empty">Todo colocado. ¡Comprueba! ✅</div>'}
        </div>
      </div>
    </div>
    <div class="m-actions">
      <button class="btn btn-primary" id="checkBtn" type="button" ${picked.length === s.lines.length && !locked ? '' : 'disabled'}>Comprobar ✓</button>
    </div>`;
  }

  modal.innerHTML = `
    <div class="m-top">
      <div class="m-world"><span class="w-dot" style="background:${world.color}"></span> ${world.icon} ${esc(world.name)}</div>
      <div class="m-vitals">
        <div class="hearts" id="hearts" aria-label="Vidas restantes">${heartsHTML()}</div>
        <button class="icon-btn close" id="closeModal" type="button" aria-label="Cerrar reto">✕</button>
      </div>
    </div>
    <div class="m-progress" aria-hidden="true">
      ${level.steps.map((_, i) => `<span class="pdot ${i < step ? 'done' : ''} ${i === step ? 'now' : ''}"></span>`).join('')}
    </div>
    <div class="m-body">
      <div class="step-kicker">${level.boss ? '👑 JEFE' : 'Reto'} · ${step + 1} de ${total}</div>
      <h2 class="step-title">${esc(level.title)}</h2>
      <p class="step-prompt">${esc(s.prompt)}</p>
      ${challenge}
      <div class="hint-row">
        <button class="hint-btn" id="hintBtn" type="button" ${run.hintShown ? 'disabled' : ''}>💡 ${run.hintShown ? 'Pista mostrada' : 'Pedir pista'}</button>
        ${run.hintUsed ? '<span class="hint-note">Las pistas bajan tu puntuación de estrellas</span>' : ''}
      </div>
      <div class="hint-box ${run.hintShown ? '' : 'hidden'}" id="hintBox">💡 ${esc(s.hint)}</div>
      <div class="feedback hidden" id="feedback" aria-live="polite"></div>
    </div>`;

  if (run.answered) lockUI();
  modal.scrollTop = 0;
}

function lockUI() {
  if (!modal) return;
  modal.querySelectorAll('.option, .chip, .order-line, #checkBtn, #hintBtn').forEach(el => { el.disabled = true; });
}

function revealHint() {
  if (!run || run.answered) return;
  run.hintShown = true;
  run.hintUsed = true;
  renderStep();
  sfx('click');
}

function showFeedback(kind, title, text, extra) {
  const fb = $('#feedback');
  if (!fb) return;
  fb.className = `feedback ${kind}`;
  const xpChip = kind === 'ok' ? `<span class="xp-pop">+${stepXP(run.level)} XP</span>` : '';
  fb.innerHTML = `<div class="fb-head">${kind === 'ok' ? '✅' : '❌'} <b>${esc(title)}</b>${xpChip}</div>
    <p>${esc(text)}</p>
    ${extra || ''}`;
  fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function awardCorrect() {
  run.xpEarned += stepXP(run.level);
  session.streak++;
  if (session.streak > save.bestStreak) {
    save.bestStreak = session.streak;
    persist();
  }
  renderHUD();
}

function handleCorrect() {
  if (!run || run.answered) return;
  run.answered = true;
  awardCorrect();
  lockUI();
  sfx('correct');
  const s = currentStep();
  const last = run.step === run.level.steps.length - 1;
  const nextLabel = last ? 'Terminar nivel 🏁' : 'Siguiente reto ▸';
  showFeedback('ok', '¡Correcto!', s.explain,
    `<div class="fb-actions"><button class="btn btn-primary" id="nextBtn" type="button">${nextLabel}</button></div>`);
  setTimeout(() => { const b = $('#nextBtn'); if (b) b.focus({ preventScroll: true }); }, 120);
}

function handleWrong(message) {
  if (!run || run.answered) return;
  run.hearts--;
  run.mistakes++;
  session.streak = 0;
  run.hintUsed = true;
  run.hintShown = true;
  renderHUD();
  const hearts = $('#hearts');
  if (hearts) hearts.innerHTML = heartsHTML();
  modal.classList.remove('shake');
  void modal.offsetWidth;
  modal.classList.add('shake');
  sfx('wrong');

  const s = currentStep();
  if (run.hearts <= 0) {
    run.answered = true;
    lockUI();
    showFeedback('bad', 'Te quedaste sin vidas…',
      'No pasa nada: los mejores programadores también fallan. Reintenta el nivel con vidas nuevas.',
      `<div class="hint-inline">💡 ${esc(s.hint)}</div>
       <div class="fb-actions">
         <button class="btn btn-primary" id="retryBtn" type="button">🔄 Reintentar nivel</button>
         <button class="btn btn-ghost" id="mapBtn" type="button">🗺️ Volver al mapa</button>
       </div>`);
    setTimeout(() => { const b = $('#retryBtn'); if (b) b.focus({ preventScroll: true }); }, 120);
  } else {
    showFeedback('bad', 'Casi…', message,
      `<div class="hint-inline">💡 ${esc(s.hint)}</div>
       <p class="hint-note" style="margin-top:8px">Te quedan ${run.hearts} ${run.hearts === 1 ? 'vida' : 'vidas'}. Inténtalo otra vez.</p>`);
  }
}

function advance() {
  if (!run) return;
  if (run.step < run.level.steps.length - 1) {
    run.step++;
    resetStepState();
    renderStep();
    sfx('click');
  } else {
    completeLevel();
  }
}

function retryLevel() {
  if (!run) return;
  const { wi, li } = run;
  openLevel(wi, li);
}

function computeStars() {
  const allowed = Math.max(1, Math.ceil(run.level.steps.length / 2));
  if (run.mistakes === 0 && !run.hintUsed) return 3;
  if (run.mistakes <= allowed) return 2;
  return 1;
}

function completeLevel() {
  if (!run || run.done) return;
  run.done = true;
  const { wi, li, level } = run;
  const key = keyOf(wi, li);
  const prev = save.stars[key] || 0;
  const stars = computeStars();
  const improved = stars > prev;
  if (improved) save.stars[key] = stars;

  let gained;
  let firstClear = prev === 0;
  if (firstClear) {
    gained = run.xpEarned + 15 + stars * 10;
  } else {
    gained = improved ? (stars - prev) * 10 : 0;
  }
  save.xp += gained;
  save.bestStreak = Math.max(save.bestStreak, session.streak);
  persist();
  renderAll();
  checkAchievements();

  const isFinal = wi === WORLDS.length - 1 && li === WORLDS[wi].levels.length - 1;
  showCompletePanel({ stars, gained, firstClear, isFinal });
  sfx('level');
  if (stars === 3 || isFinal) confetti(isFinal ? 140 : 80);
}

function showCompletePanel({ stars, gained, firstClear, isFinal }) {
  const { level } = run;
  const next = nextPlayable();
  const heartsLeft = run.hearts;
  const gainText = firstClear
    ? `+${gained} XP`
    : (gained ? `¡Récord mejorado! +${gained} XP` : 'Práctica completada · sin XP nuevo');

  modal.innerHTML = `
    <div class="complete">
      <div class="complete-emoji" aria-hidden="true">${isFinal ? '🏆' : stars === 3 ? '🌟' : stars === 2 ? '🎉' : '✅'}</div>
      <h2>${isFinal ? '¡Has completado CodeQuest!' : '¡Nivel superado!'}</h2>
      <p class="complete-sub">${esc(level.title)}</p>
      <div class="big-stars" aria-label="${stars} de 3 estrellas">
        ${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}" style="--d:${i * 0.12}s">★</span>`).join('')}
      </div>
      <p class="gain">${gainText}</p>
      <p class="complete-stats">❤️ ${heartsLeft} ${heartsLeft === 1 ? 'vida' : 'vidas'} restantes · 💡 ${run.hintUsed ? 'pista usada' : 'sin pistas'} · 🔥 racha ${session.streak}</p>
      <div class="complete-actions">
        ${next ? `<button class="btn btn-primary" id="nextLevelBtn" type="button" data-next-w="${next.w}" data-next-l="${next.l}">▸ Siguiente nivel</button>` : ''}
        <button class="btn btn-ghost" id="backMapBtn" type="button">🗺️ Volver al mapa</button>
      </div>
      ${isFinal ? `<p class="final-note">Has completado todos los mundos: JavaScript y Python. Puedes volver a cualquier mundo para conseguir las 3 estrellas en todos los niveles. ¡Ahora a crear tus propias ideas! 🚀</p>` : ''}
    </div>`;

  setTimeout(() => {
    const b = $('#nextLevelBtn') || $('#backMapBtn');
    if (b) b.focus({ preventScroll: true });
  }, 120);
}

/* ------------------------- EVENTOS ------------------------- */

worldsEl.addEventListener('click', (e) => {
  const node = e.target.closest('.node');
  if (!node) return;
  openLevel(Number(node.dataset.w), Number(node.dataset.l));
});

modal.addEventListener('click', (e) => {
  if (!run) return;

  const closeBtn = e.target.closest('#closeModal');
  if (closeBtn) { closeLevel(); return; }

  const backMap = e.target.closest('#backMapBtn, #mapBtn');
  if (backMap) { closeLevel(true); return; }

  const nextLevel = e.target.closest('#nextLevelBtn');
  if (nextLevel) {
    openLevel(Number(nextLevel.dataset.nextW), Number(nextLevel.dataset.nextL));
    return;
  }

  const retry = e.target.closest('#retryBtn');
  if (retry) { retryLevel(); return; }

  const hint = e.target.closest('#hintBtn');
  if (hint) { revealHint(); return; }

  const next = e.target.closest('#nextBtn');
  if (next) { advance(); return; }

  const check = e.target.closest('#checkBtn');
  if (check) {
    if (!run || run.answered) return;
    const s = currentStep();
    if (s.type === 'fill') {
      if (run.selection === null) return;
      if (String(run.selection) === String(s.answer)) handleCorrect();
      else handleWrong('Ese valor no encaja aquí.');
    } else if (s.type === 'order') {
      if (run.picked.length !== s.lines.length) return;
      if (run.picked.every((idx, i) => idx === i)) handleCorrect();
      else handleWrong('Todavía no está en el orden correcto.');
    }
    return;
  }

  const chip = e.target.closest('[data-chip]');
  if (chip && !run.answered) {
    run.selection = chip.dataset.chip;
    renderStep();
    sfx('click');
    return;
  }

  const poolLine = e.target.closest('[data-pool]');
  if (poolLine && !run.answered) {
    const idx = Number(poolLine.dataset.pool);
    run.picked.push(idx);
    run.pool = run.pool.filter(x => x !== idx);
    renderStep();
    sfx('click');
    return;
  }

  const pickedLine = e.target.closest('[data-picked]');
  if (pickedLine && !run.answered) {
    const idx = Number(pickedLine.dataset.picked);
    run.picked = run.picked.filter(x => x !== idx);
    run.pool.push(idx);
    renderStep();
    sfx('click');
    return;
  }

  const option = e.target.closest('.option');
  if (option && !run.answered && !option.disabled) {
    const idx = Number(option.dataset.opt);
    const s = currentStep();
    const fb = $('#feedback');
    if (fb) fb.classList.add('hidden');
    if (idx === s.answer) {
      option.classList.add('correct');
      handleCorrect();
    } else {
      option.classList.add('wrong');
      option.disabled = true;
      handleWrong('Esa opción no es la correcta.');
    }
  }
});

$('#soundBtn').addEventListener('click', () => {
  save.sound = !save.sound;
  persist();
  renderHUD();
  if (save.sound) sfx('click');
});

$('#resetBtn').addEventListener('click', () => {
  if (!window.confirm('¿Seguro que quieres borrar todo tu progreso, estrellas y logros?')) return;
  save = { ...DEFAULT_SAVE, stars: {}, achievements: [] };
  session.streak = 0;
  persist();
  renderAll();
  toast('🧹 Progreso reiniciado. ¡Empieza una nueva aventura!');
});

$('#continueBtn').addEventListener('click', () => {
  const next = nextPlayable();
  if (next) openLevel(next.w, next.l);
  else $('#logros').scrollIntoView({ behavior: 'smooth' });
});

document.addEventListener('keydown', (e) => {
  if (!run) return;

  if (e.key === 'Tab') {
    const focusables = Array.from(modal.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
    return;
  }

  if (e.key === 'Escape') {
    e.preventDefault();
    closeLevel();
    return;
  }

  if (e.key === 'Enter') {
    if (e.target && e.target.closest && e.target.closest('button')) return;
    const nextBtn = $('#nextBtn');
    if (nextBtn) { nextBtn.click(); return; }
    const retryBtn = $('#retryBtn');
    if (retryBtn) { retryBtn.click(); return; }
    const nextLevelBtn = $('#nextLevelBtn');
    if (nextLevelBtn) { nextLevelBtn.click(); return; }
    const checkBtn = $('#checkBtn');
    if (checkBtn && !checkBtn.disabled) { checkBtn.click(); return; }
    const optionFocus = document.activeElement;
    if (optionFocus && optionFocus.classList && optionFocus.classList.contains('option')) return;
  }

  if (/^[1-4]$/.test(e.key) && !run.answered) {
    const opt = modal.querySelector(`.option[data-opt="${Number(e.key) - 1}"]`);
    if (opt && !opt.disabled) opt.click();
  }
});

/* ------------------------- MODO LIBRE (SANDBOX) ------------------------- */

const SB_KEY = 'codequest.sandbox.v1';

const SB_DEFAULT = [
  '// ¡Bienvenido al modo libre!',
  '// Escribe JavaScript y pulsa Ejecutar (o Ctrl + Enter).',
  '',
  'const nombre = "Byte";',
  'let energia = 100;',
  '',
  'for (let i = 1; i <= 3; i++) {',
  '  energia = energia + 10;',
  '  console.log("Paso " + i + ": energía " + energia);',
  '}',
  '',
  'console.log("¡Listo, " + nombre + "!");'
].join('\n');

const SB_EXAMPLES = {
  hola: [
    'const nombre = "mundo";',
    '',
    'console.log("¡Hola, " + nombre + "!");',
    'console.log("Bienvenido al modo libre de CodeQuest.");'
  ].join('\n'),
  fizzbuzz: [
    'for (let i = 1; i <= 15; i++) {',
    '  if (i % 15 === 0) console.log("FizzBuzz");',
    '  else if (i % 3 === 0) console.log("Fizz");',
    '  else if (i % 5 === 0) console.log("Buzz");',
    '  else console.log(i);',
    '}'
  ].join('\n'),
  frutas: [
    'const frutas = ["manzana", "plátano", "cereza"];',
    '',
    'frutas.forEach(function (fruta, i) {',
    '  console.log((i + 1) + ". " + fruta);',
    '});',
    '',
    'console.log("Total: " + frutas.length + " frutas");'
  ].join('\n'),
  fibonacci: [
    'function fibonacci(n) {',
    '  const serie = [0, 1];',
    '  for (let i = 2; i < n; i++) {',
    '    serie.push(serie[i - 1] + serie[i - 2]);',
    '  }',
    '  return serie.slice(0, n);',
    '}',
    '',
    'console.log(fibonacci(10).join(", "));'
  ].join('\n'),
  promedio: [
    'const notas = [8, 6, 9, 7, 10, 5];',
    'const suma = notas.reduce((total, nota) => total + nota, 0);',
    'const promedio = suma / notas.length;',
    '',
    'console.log("Notas:", notas);',
    'console.log("Promedio:", promedio.toFixed(2));'
  ].join('\n')
};

// El código se ejecuta dentro de un Web Worker: sin acceso a la página,
// al DOM ni al localStorage. Si tarda demasiado, se termina desde fuera.
const SB_WORKER = `
var sent = 0;

function fmt(v) {
  if (typeof v === 'string') return v;
  if (v === undefined) return 'undefined';
  if (v === null) return 'null';
  if (typeof v === 'function') return '[Function ' + (v.name || 'anónima') + ']';
  if (typeof v === 'symbol') return v.toString();
  if (typeof v === 'bigint') return v.toString() + 'n';
  if (v instanceof Error) return v.name + ': ' + v.message;
  try {
    var seen = new WeakSet();
    var out = JSON.stringify(v, function (k, val) {
      if (typeof val === 'object' && val !== null) {
        if (seen.has(val)) return '[Circular]';
        seen.add(val);
      }
      if (typeof val === 'function') return '[Function]';
      if (typeof val === 'bigint') return val.toString() + 'n';
      return val;
    }, 2);
    return out === undefined ? String(v) : out;
  } catch (e) {
    return String(v);
  }
}

function send(level, args) {
  if (sent >= 300) return;
  sent++;
  var parts = [];
  for (var i = 0; i < args.length; i++) parts.push(fmt(args[i]));
  self.postMessage({ type: 'log', level: level, text: parts.join(' ') });
}

var sandboxConsole = {
  log: function () { send('log', arguments); },
  info: function () { send('info', arguments); },
  debug: function () { send('log', arguments); },
  warn: function () { send('warn', arguments); },
  error: function () { send('error', arguments); },
  table: function () { send('log', arguments); }
};

self.onmessage = function (e) {
  try {
    var fn = new Function('console', e.data.code);
    fn(sandboxConsole);
    self.postMessage({ type: 'done' });
  } catch (err) {
    self.postMessage({
      type: 'error',
      text: (err && err.name ? err.name + ': ' : '') + (err && err.message ? err.message : String(err))
    });
  }
};

self.addEventListener('unhandledrejection', function (ev) {
  var r = ev.reason;
  self.postMessage({
    type: 'error',
    text: 'Promesa rechazada: ' + (r && r.message ? r.message : String(r))
  });
});
`;

function initSandbox() {
  const editor = $('#codeEditor');
  const output = $('#codeOutput');
  const statusEl = $('#sbStatus');
  const linesEl = $('#sbLines');
  const section = $('#sandbox');
  const runBtn = $('#runCode');
  const clearBtn = $('#clearOutput');
  if (!editor || !output || !statusEl || !section) return;

  let worker = null;
  let url = null;
  let timeout = null;
  let cleanup = null;
  let saveTimer = null;
  let hadOutput = false;

  function setStatus(text, cls) {
    statusEl.textContent = text;
    statusEl.className = 'sb-status' + (cls ? ' ' + cls : '');
  }

  function countLines() {
    const n = editor.value.split('\n').length;
    linesEl.textContent = n + (n === 1 ? ' línea' : ' líneas');
  }

  function saveCode() {
    try { localStorage.setItem(SB_KEY, editor.value); } catch (e) { /* modo privado */ }
  }

  function addLine(text, cls) {
    hadOutput = true;
    const el = document.createElement('span');
    el.className = 'out-line' + (cls ? ' ' + cls : '');
    el.textContent = text;
    output.appendChild(el);
    output.scrollTop = output.scrollHeight;
  }

  function resetOutput() {
    output.innerHTML = '<span class="out-muted">// Pulsa «Ejecutar» para ver el resultado…</span>';
    hadOutput = false;
  }

  function stopWorker() {
    if (timeout) { clearTimeout(timeout); timeout = null; }
    if (cleanup) { clearTimeout(cleanup); cleanup = null; }
    if (worker) { worker.terminate(); worker = null; }
    if (url) { URL.revokeObjectURL(url); url = null; }
  }

  function finish(ok, message) {
    if (timeout) { clearTimeout(timeout); timeout = null; }
    if (message) addLine(message, 'out-err');
    if (ok) {
      if (!hadOutput) addLine('// (sin salida: usa console.log para mostrar algo)', 'out-muted');
      setStatus('Hecho', 'ok');
    } else {
      setStatus('Error', 'err');
    }
    // Deja una pequeña ventana para errores asíncronos antes de terminar.
    if (worker) {
      if (cleanup) clearTimeout(cleanup);
      cleanup = setTimeout(stopWorker, 600);
    }
  }

  function runCode() {
    stopWorker();
    output.innerHTML = '';
    hadOutput = false;

    if (!editor.value.trim()) {
      addLine('// Escribe algo de código primero…', 'out-muted');
      setStatus('Vacío');
      editor.focus();
      return;
    }

    setStatus('Ejecutando…', 'run');
    try {
      url = URL.createObjectURL(new Blob([SB_WORKER], { type: 'text/javascript' }));
      worker = new Worker(url);
    } catch (err) {
      addLine('No se pudo iniciar el entorno: ' + err.message, 'out-err');
      setStatus('Error', 'err');
      return;
    }

    worker.onmessage = function (ev) {
      const msg = ev.data || {};
      if (msg.type === 'log') {
        addLine(msg.text === '' ? ' ' : msg.text, 'out-' + (msg.level === 'log' ? 'log' : msg.level));
      } else if (msg.type === 'error') {
        finish(false, '❌ ' + msg.text);
      } else if (msg.type === 'done') {
        finish(true);
      }
    };

    worker.onerror = function (ev) {
      ev.preventDefault();
      finish(false, '❌ Error inesperado: ' + (ev.message || 'desconocido'));
    };

    timeout = setTimeout(function () {
      timeout = null;
      stopWorker();
      addLine('⏱ Tiempo agotado (3 s). ¿Tienes un bucle infinito?', 'out-warn');
      setStatus('Tiempo agotado', 'err');
    }, 3000);

    worker.postMessage({ code: editor.value });
  }

  function loadExample(name) {
    const code = SB_EXAMPLES[name];
    if (!code) return;
    editor.value = code;
    countLines();
    saveCode();
    resetOutput();
    setStatus('Ejemplo cargado', 'ok');
    editor.focus();
  }

  let stored = null;
  try { stored = localStorage.getItem(SB_KEY); } catch (e) { /* modo privado */ }
  editor.value = stored !== null ? stored : SB_DEFAULT;
  countLines();
  resetOutput();

  editor.addEventListener('input', function () {
    countLines();
    setStatus('Editado');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveCode, 350);
  });

  editor.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.setRangeText('  ', start, end, 'end');
      countLines();
      setStatus('Editado');
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveCode, 350);
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      runCode();
    }
  });

  runBtn.addEventListener('click', runCode);
  clearBtn.addEventListener('click', function () {
    stopWorker();
    resetOutput();
    setStatus('Listo');
    editor.focus();
  });

  section.querySelectorAll('[data-example]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      loadExample(btn.dataset.example);
    });
  });
}

/* ------------------------- ARRANQUE ------------------------- */

// Si el guardado tiene datos de una versión anterior, se mantiene lo válido.
renderAll();
initSandbox();
