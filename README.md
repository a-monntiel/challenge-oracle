# Amigo Secreto

Aplicación mínima para capturar una lista de nombres y realizar un sorteo aleatorio del “amigo secreto”.

## Cómo usar
1. Abre `index.html` con cualquier navegador moderno.
2. Escribe un nombre en el campo y presiona **Añadir** (o Enter).
3. Repite hasta completar la lista.
4. Haz clic en **Sortear amigo** para ver el nombre elegido.

## Validaciones
- Si el campo está vacío, muestra un `alert`.
- No permite nombres duplicados (se comparan sin distinguir mayúsculas).

## Decisiones simples de implementación
- La lista se mantiene en memoria (array `amigos`).
- El sorteo usa `Math.random()` y `Math.floor()` para generar un índice válido.
- Se pinta la lista y el resultado en `<ul>` para mantener la semántica simple.

## Estructura