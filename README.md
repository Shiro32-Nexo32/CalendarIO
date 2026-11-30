# CalendarIO · Diciembre para Lara

Calendario de Adviento local, sin API, sin alojamiento web y sin dependencias externas. Hecho con HTML, CSS y JavaScript nativos.

## Abrir
1. Descarga el repositorio con **Code → Download ZIP**.
2. Extrae el ZIP.
3. Abre `index.html` con Opera. Para probar todas las cartas, abre `index-dev.html`.

## Imágenes dentro de las cartas
Las imágenes personales se muestran dentro de la ventana que aparece al abrir una carta. No forman parte de la portada ni de las ilustraciones de las cartas exteriores.

Ocho imágenes personales están preparadas para los días 2, 4, 6, 8, 10, 12, 14 y 16. Descarga `CalendarIO-personal-day-images.zip` y extrae su contenido en la carpeta principal del proyecto, junto a `index.html`. Debe quedar `assets/day-images/day-02.webp`, etc.

Cada día admite una imagen opcional. Para añadir otra, copia un archivo con el nombre `day-XX.webp` en `assets/day-images/`. Se admiten WEBP, JPG, PNG y JPEG. Si no hay archivo, se conserva el texto y la decoración del regalo.

Consulta `assets/day-images/README.md`.

## Música
Coloca el MP3 en `assets/audio/christmas-bells.mp3`. La música arranca tras la primera interacción y se puede pausar desde el botón superior.

## Privacidad
El repositorio GitHub es público. Las fotografías y el MP3 están excluidos de Git mediante `.gitignore`. No subas esos archivos al repositorio.

## Guardado
El progreso utiliza el almacenamiento local del navegador. En archivos `file://`, el comportamiento puede variar entre navegadores; prueba cerrar y volver a abrir el mismo archivo en el mismo perfil antes de entregar.
