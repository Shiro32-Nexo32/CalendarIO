# CalendarIO · Diciembre para Lara

Calendario de Adviento local, sin API, sin alojamiento web y sin dependencias externas. Está hecho con HTML, CSS y JavaScript nativos.

## Qué incluye
- 24 cartas de baraja con retratos pixel art, tomadas de la hoja visual de referencia.
- Desbloqueo por fecha local: solo se pueden abrir las cartas del día y las anteriores.
- Progreso guardado en el navegador mediante `localStorage`.
- Modo de desarrollo para probar las 24 cartas antes de diciembre.
- Música ambiental desde un MP3 proporcionado por Raül.
- Ruleta de maquillaje con resultado fijo: eyeliner.
- Diseño adaptable a escritorio y móvil.

## Abrir el calendario
1. Descarga el repositorio con **Code → Download ZIP**.
2. Extrae el ZIP completamente a una carpeta normal del ordenador.
3. Abre `index.html` con Opera.
4. Siempre vuelve a abrir ese mismo archivo desde la misma carpeta y usando el mismo perfil de Opera.

No hace falta instalar nada, usar BAT, abrir PowerShell ni tener conexión a Internet.

## Recursos visuales
Descarga también el paquete **CalendarIO-visual-assets.zip** que he preparado en el chat y extrae su contenido dentro de la carpeta raíz del proyecto, combinando las carpetas `assets` existentes.

Los dos archivos que contiene son:
- `assets/cards/cards-sheet.webp`: hoja 6×4 de las cartas. La página recorta cada carta automáticamente y superpone el número.
- `assets/images/cafe-lara.webp`: escena navideña del puesto con el letrero, gatos, conejitos y chocolate caliente.

Si alguno falta, la web conserva una ilustración SVG alternativa. Las fotografías personales y el MP3 van en sus rutas específicas más abajo.

## Modo de desarrollo
Para probar las 24 cartas aunque aún no sea diciembre, haz doble clic en `index-dev.html`. Ese archivo abre automáticamente `index.html` en modo de desarrollo. También puedes abrir manualmente `index.html?dev=1`.

En este modo:
- Las 24 cartas quedan desbloqueadas.
- El mensaje del calendario sigue diciendo: «El calendario empieza el 1 de diciembre. La primera puerta se iluminará mañana.»
- Aparece una pequeña barra DEV con un botón para reiniciar las pruebas.
- El progreso de desarrollo se guarda en una clave separada y no altera el progreso real de Lara.

Sin `?dev=1`, el calendario aplica el desbloqueo normal por fecha.

## Música MP3
Coloca tu MP3 de campanillas en esta ruta exacta:

`assets/audio/christmas-bells.mp3`

La música comienza después de pulsar «Abrir el calendario» por las restricciones de reproducción automática de los navegadores. Se reproduce en bucle a volumen bajo. El botón «Música» permite pausarla y reanudarla.

No se incluye ningún pitido generado. Si todavía no has añadido el archivo MP3, la página funciona igualmente.

## Fotografías personales
Las fotografías NO se guardan en este repositorio público. Añádelas solo a tu copia local, dentro de `assets/photos/`. Consulta `assets/photos/README.md` para los nombres esperados.

El MP3 también se mantiene fuera de Git mediante `.gitignore`, para que puedas añadir tu pista localmente sin subirla al repositorio público.

## Guardado y prueba antes de entregar
El progreso se guarda en el almacenamiento local del navegador. En archivos abiertos directamente mediante `file://`, los navegadores no garantizan de manera uniforme ese comportamiento. Antes de entregar:
1. Abre `index-dev.html` y descubre una o dos cartas.
2. Cierra completamente Opera.
3. Vuelve a abrir el mismo archivo desde la misma carpeta y perfil.
4. Comprueba que las cartas siguen marcadas como descubiertas.

No muevas ni renombres la carpeta después de empezar. No uses navegación privada ni borres los datos del navegador. El progreso no se sincroniza entre dispositivos.

## Contenido
Los textos están en `js/content.js`. No hay referencias a regalos futuros antes de abrir el día correspondiente.
