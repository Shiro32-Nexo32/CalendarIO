# CalendarIO · Diciembre para Lara

Calendario de Adviento local, sin API ni alojamiento web.

## Instalar los recursos completos
Descarga el repositorio y, por separado, `CalendarIO-assets-completo.zip`. Extrae el segundo ZIP en la carpeta principal del proyecto, junto a `index.html`, y combina la carpeta `assets` existente.

Este paquete incorpora:
- 24 cartas exteriores y escenario principal del calendario.
- 12 ilustraciones pixel art de regalos y experiencias.
- 8 recuerdos personales transformados a pixel art.

Las ilustraciones de regalo aparecen dentro de la ventana modal al abrir el día correspondiente. Por ejemplo, el día 20 muestra la botella de Jagger, no el icono decorativo genérico.

## Abrir
1. Descarga el repositorio con **Code → Download ZIP**.
2. Descarga `CalendarIO-assets-completo.zip`.
3. Extrae ambos ZIP en carpetas separadas.
4. Copia la carpeta `assets` del paquete de recursos en la raíz del proyecto y acepta combinarla con la carpeta `assets` existente.
5. Abre `index-dev.html` para probar las 24 cartas.

## Imágenes personales y regalos
Las imágenes se guardan en `assets/day-images/day-XX.webp`. La lista completa está en `assets/day-images/README.md`. Si una imagen existe, se muestra dentro del modal; el icono genérico se oculta. Si no existe, la página mantiene el contenido textual.

## Música
Coloca el MP3 en `assets/audio/christmas-bells.mp3`.

## Privacidad
El repositorio GitHub es público. Las imágenes personales y el MP3 están excluidos de Git mediante `.gitignore`. Mantén esos archivos en tu copia local, no los subas al repositorio.

## Guardado
El progreso utiliza el almacenamiento local del navegador. En archivos `file://`, el comportamiento puede variar entre navegadores; prueba cerrar y volver a abrir el mismo archivo en el mismo perfil antes de entregar.
