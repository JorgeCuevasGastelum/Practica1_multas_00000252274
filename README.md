# Práctica 1 — Descubriendo TypeScript

## 2. El error de JavaScript

```js
function calcularMulta(prestamo){
    const cargoFijo = 50;
    return prestamo.multa + cargoFijo;
}

const prestamo = { multa: '350', ejemplar: 14};
console.log('La multa es por: ', calcularMulta(prestamo));
```

Lo que anoté antes de ejecutarlo: que el resultado daria 400, porque 350 + 50 = 400.

Lo que realmente imprimió: 35050


La multa venía como texto (350, entre comillas), así que el signo + no sumó:
concatenó. JavaScript convirtió el 50 a texto y pegó las dos cadenas: 350 + 50 → 35050.

## ¿Hubo algún error, alguna advertencia o algo en la consola que avisara?

No. Absolutamente nada. ya que en teoria el programa esta bien solo que no esta haciendo exactamente lo que era nuestra intención.


## 3. Anotar el tipo
Revisión con el compilador (sin generar archivos):

```
$ npx tsc --noEmit
multas.ts(11,30): error TS2322: Type 'string' is not assignable to type 'number'.
```

Ahora sí hubo aviso, y antes de ejecutar nada. dice que un string no se puede asignar donde se espera un
number.

Ejecución con el error todavía puesto:

```
$ node multas.ts
La multa es por:  35050
```

Corrió igual, y volvió a dar el resultado equivocado.

## Si el archivo tiene un error de tipos, ¿por qué node lo ejecuta?

Porque los tipos no existen en tiempo de ejecución. Las anotaciones (: number,
: Prestamo, la interface) son información que solo le sirve al compilador.

basicamente: TypeScript no es un intérprete ni un guardia en tiempo de ejecución.
Es un revisor que trabaja antes, mientras escribes. Si ignoras lo que te dice y ejecutas
de todos modos, el programa corre con el error dentro.

## ¿Cuál comando revisa y cuál ejecuta?


npx tsc --noEmit - Revisa - los tipos. No genera ningún archivo, no ejecuta nada. Devuelve código de salida 1 si encuentra errores y 0 si todo está bien. Es el que hay que correr antes de dar por terminado el trabajo.
node multas.ts - Ejecuta - el programa. Borra las anotaciones de tipo sin revisarlas y corre el código. Le da igual que haya errores de tipos.

Son dos herramientas distintas para dos momentos distintos.


## Conclusión

JavaScript ejecutó un cálculo de multas equivocado sin decir una palabra. TypeScript encontró
exactamente el mismo error en la linea especificada, antes de correr nada, y lo describió en una sola
frase. Los tipos no cambiaron una coma de lo que hace el programa, Node los borra antes de
ejecutar pero cambiaron por completo el momento en que uno se entera del problema.
