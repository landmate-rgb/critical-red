
---
title: Resolución de tiradas
description: Sistema de resolución de acciones mediante 3d10, Dado Medio, Dado Mayor y tiradas abiertas.
sidebar:
  order: 1
---

El sistema original de *Interlock* emplea una tirada de **1d10**, un método rápido y sencillo, pero que introduce un grado de aleatoriedad muy elevado.

En la práctica, un personaje experto puede fracasar por una mala tirada con la misma facilidad que un inexperto puede obtener un resultado excepcional gracias a un golpe de suerte. Aunque esta imprevisibilidad forma parte del estilo del juego, también puede reducir la importancia de las habilidades y hacer que los resultados dependan demasiado del azar.

Para representar mejor la diferencia entre personajes competentes y personajes inexpertos, esta adaptación adopta el sistema utilizado en *Rápido y Fácil*: en lugar de lanzar un único dado, se lanzan **3d10** y se toma el **resultado intermedio**. Este método reduce los resultados extremos, aumenta la consistencia de las acciones y permite que la capacidad real de los personajes tenga un mayor peso en el desenlace de las tiradas, sin eliminar por completo la incertidumbre inherente al juego.

![Resolución de tiradas](../resources/resolucion-tiradas.webp)

## La regla básica: el Dado Medio

Para resolver cualquier acción, el jugador debe lanzar **tres dados de diez caras (3d10)**. Una vez lanzados, los dados se ordenan de menor a mayor valor. Por norma general, se ignora el resultado más alto y el más bajo, conservando únicamente el **Dado Medio**.

El resultado final de la acción se calcula mediante la siguiente fórmula:

\[
\text{TOTAL} = \text{Atributo} + \text{Habilidad} + \text{Dado Medio (3d10)}
\]

Para que la acción tenga éxito, el **TOTAL** debe ser **igual o superior** al **Valor de Dificultad (DV)** asignado por el Director de Juego.

## Alternativa: el Dado Mayor

Existen situaciones específicas que permiten modificar la regla básica:

- Se puede gastar un **Punto de Suerte** antes de lanzar los dados.
- Tener la ventaja **Maestría Suprema**.

En estos casos, el jugador modifica el método de selección: **ignora el Dado Medio y utiliza el Dado Mayor** (el resultado más alto de los tres dados) para sumarlo a su Atributo y Habilidad.

## Tiradas abiertas

Cuando el dado seleccionado para resolver la acción (sea el *Dado Medio* por tirada estándar, o el *Dado Mayor* por Suerte o ventaja) resulta ser un **10 natural**, la tirada se vuelve **Abierta**:

1. El jugador anota los 10 puntos iniciales.
2. A continuación, vuelve a lanzar **3d10 nuevos**.
3. Esta segunda tirada se resolverá **estrictamente mediante la regla del Dado Medio**. Está terminantemente prohibido aplicar el Dado Mayor en esta instancia, sin importar el origen del beneficio inicial.
4. El nuevo Dado Medio obtenido se suma al TOTAL de la acción. Si este nuevo dado resultase ser también un **10 natural**, la tirada vuelve a explotar, sumando otros 10 puntos y repitiendo este procedimiento de forma sucesiva.

## Impactos críticos

Los impactos críticos se activan de forma normal según las reglas de *Cyberpunk RED* (dos o más «6» en los dados de daño). Sin embargo, interactúan con el sistema de resolución de 3d10 de la siguiente manera:

- **Efecto por tirada abierta:** si el ataque impactó gracias a una tirada abierta (un 10 natural en el dado seleccionado de la tirada de 3d10), el atacante añade **+1 dado de daño (1d6)** a la tirada de daño de su arma. Esto aumenta la probabilidad de activar el Impacto Crítico y sus heridas asociadas.

## Fallo crítico

Si en cualquier tirada de 3d10 (ya sea la inicial o una tirada abierta posterior) aparecen **dos o más dados con el valor «1»**, la acción se considera una **Pifia Automática**.

La acción falla de forma catastrófica inmediatamente. Se ignora por completo el uso del *Dado Mayor* y cualquier recurso invertido en la tirada (los cuales se pierden de todos modos). El Director de Juego determinará las consecuencias del fallo.

> La regla de Fallo crítico está diseñada para compensar la regla de margen de éxito para los impactos críticos, con la introducción de la regla de Dado Mayor.


## Modificación a la iniciativa

En *Cyberpunk RED*, la iniciativa se calcula sumando REF + 1d10 + (posibles modificadores). Para mantener la compatibilidad con el sistema de 3d10 sin alterar la escala del juego, se aplica la siguiente regla:

- **La tirada de iniciativa:** al comienzo del combate, cada personaje lanza **3d10** y se queda estrictamente con el **Dado Medio** para sumarlo a su Atributo y calcular su orden de turno.
- **Uso de Suerte / Maestría:** al no ser una tirada de habilidad estándar, **no se puede aplicar la ventaja de Maestría Suprema** en la iniciativa. Sin embargo, un jugador **sí puede gastar 1 Punto de Suerte** antes de lanzar para quedarse con el **Dado Mayor**, representando reflejos felinos en el arranque del combate.
- **Sin explosiones ni pifias:** dado que la iniciativa solo determina el orden de actuación y no un éxito o fracaso, **un 10 en el dado seleccionado no explota**, ni un doble 1 provoca una pifia. En caso de empates en el total, rompe el empate el Atributo de REF más alto.

## Modificación al fuego de supresión

El Fuego de Supresión en *Cyberpunk RED* obliga a todos los enemigos en un área a realizar una tirada de **Concentración** contra un DV fijo de la tirada de ataque del tirador. Con el sistema de 3d10, esta mecánica se resuelve de la siguiente manera:

- **El DV de supresión:** el tirador realiza su tirada de ataque usando **3d10 (Dado Medio)**. El total obtenido se convierte en el DV que los enemigos deben superar. Si el tirador usa **Suerte** para utilizar el **Dado Mayor**, el DV para los enemigos será sustancialmente más alto, representando una ráfaga asfixiante y aterradora.
- **La tirada de Concentración:** los defensores tiran su Concentración de forma estándar usando **3d10 (Dado Medio)** para intentar superar el DV.
- **Uso de Suerte:** un defensor puede gastar **1 Punto de Suerte** para usar su **Dado Mayor** en esta tirada de salvación y evitar quedar suprimido bajo el fuego enemigo.

![Cyberpunk Edgerunners](https://landmate.wordpress.com/wp-content/uploads/2026/10/edgerunners-update.webp)

## Ventaja única: Maestría Suprema

- **Coste:** 5 Puntos de Habilidad.
- **Requisito previo:** nivel 9 o superior en la Habilidad elegida.
- **Restricción:** un personaje solo puede adquirir esta ventaja **una única vez** a lo largo de toda su carrera, y debe ir vinculada a **una sola habilidad específica**. Representa la marca registrada y el área de especialización absoluta de una leyenda en ciernes. Debido al límite de Habilidad inicial de 6, esta ventaja nunca puede adquirirse durante la creación de personaje.
- **Beneficio:** siempre que el personaje realice una tirada utilizando la habilidad vinculada a esta ventaja, utilizará de forma automática y pasiva el **Dado Mayor** de la tirada, sin necesidad de gastar Puntos de Suerte.
