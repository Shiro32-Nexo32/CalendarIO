# CalendarIO · Diciembre para Lara

Calendario de Adviento local, sin API, sin alojamiento web y sin dependencias externas. Está hecho con HTML, CSS y JavaScript nativos.

## Contenido
Los 24 regalos y días de recuerdos están definidos en `js/content.js`. Los regalos siguen la lista original: Bubble Tea + Crepes, Conguitos, masaje nocturno, Japo, chocolates con fresa de La Maquinista, crepes caseros hechos por Raül, Nunchuk de Wii, ruleta de maquillaje con resultado eyeliner, Boo Basket, Jagger, Harry Potter y el plan navideño de Barcelona. Los días restantes son para fotografías o recuerdos.

El vale del Japo no menciona el plan final. La sorpresa del día 24 solo se explica al abrir el propio día 24.

## Abrir el calendario
1. Descarga el repositorio con **Code → Download ZIP**.
2. Extrae el ZIP completamente a una carpeta normal.
3. Abre `index.html` con Opera.
4. Para probar todo antes de diciembre, abre `index-dev.html`.

## Imágenes opcionales para cada día
Puedes poner una imagen en cualquiera de los días, sin tener que editar el código.

Colócalas en:

`assets/day-images/`

Usa nombres `day-01.jpg` hasta `day-24.jpg`. También se admiten PNG, WEBP y JPEG. Ejemplo: la imagen de la sorpresa del día 7 sería `assets/day-images/day-07.jpg`.

Si existe imagen, se muestra al abrir la carta. Si no existe, el calendario conserva el título, el texto y la presentación propia de ese día. Puedes poner imágenes a los 24 días o únicamente a algunos.

Consulta `assets/day-images/README.md` para ver las instrucciones completas.

## Música
Coloca el MP3 de campanillas en:

`assets/audio/christmas-bells.mp3`

La música comienza después de pulsar «Abrir el calendario», porque el navegador bloquea normalmente la reproducción automática antes de una interacción. Se reproduce en bucle y se puede pausar desde el botón superior.

## Privacidad de tus archivos
El repositorio GitHub es público. Por eso las fotografías, imágenes personales de los días y el MP3 están excluidos de Git mediante `.gitignore`. Añádelos a tu copia local después de descargar el ZIP. No los subas al repositorio.

## Progreso y desbloqueo
El calendario normal desbloquea el día correspondiente según la fecha local. Los días anteriores siguen disponibles. El modo de desarrollo permite abrir las 24 cartas y guarda su progreso por separado.

El progreso usa el almacenamiento local del navegador. Antes de entregar, prueba cerrar y volver a abrir el mismo archivo en el mismo navegador y perfil. En archivos `file://`, el comportamiento de almacenamiento puede variar según el navegador.
