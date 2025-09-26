## Preguntas - Guia de Laboratorio IV

### Pregunta - Pagina 8
**Analicemos ¿Que ocurre en cada caso presentado anteriormente con los operadores y porque JS me permite esto?**

**Respuesta:**  
En JavaScript los operadores siguen un orden de prioridad. Por eso, en una expresion como `3 + 7 * 7` primero se hace la multiplicacion y luego la suma, dando 52. En cambio, si usamos parentesis como `(3 + 7) * 7`, la suma se hace antes y el resultado cambia a 70. Esto ocurre porque JS respeta reglas claras de precedencia y asociatividad, y permite combinarlos siempre que sigamos ese orden.

### Pregunta - Pagina 9
**Analicemos ¿El comportamiento de los flujos de control es similar a otros lenguajes y ambientes de desarrollo?**

**Respuesta:**  
Si, en JavaScript los flujos de control funcionan de forma parecida a otros lenguajes. Con `if` y `else` se revisa una condicion y segun sea verdadera o falsa se ejecuta un bloque de codigo. Lo unico que cambia un poco es como JS maneja las comparaciones: `==` compara solo el valor y `===` compara valor y tipo, por eso `'1' == 1` da verdadero, pero `'1' === 1` da falso.

# 00202124_practica04_seccion02
