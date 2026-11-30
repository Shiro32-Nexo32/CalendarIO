# Imágenes personales de cada día

Estas imágenes aparecen **dentro de la ventana que se abre al pulsar una carta**, no en la portada ni en los retratos exteriores.

## Ocho fotos adaptadas ya preparadas

Extrae el paquete `CalendarIO-personal-day-images.zip` dentro de la carpeta principal del proyecto (la misma donde está `index.html`). El ZIP contiene la ruta completa `assets/day-images/`.

Los archivos deben quedar exactamente así:

- `assets/day-images/day-02.webp`
- `assets/day-images/day-04.webp`
- `assets/day-images/day-06.webp`
- `assets/day-images/day-08.webp`
- `assets/day-images/day-10.webp`
- `assets/day-images/day-12.webp`
- `assets/day-images/day-14.webp`
- `assets/day-images/day-16.webp`

En `js/content.js` estos ocho días también tienen declarada su ruta exacta.

## Otras imágenes opcionales

Puedes añadir imágenes a cualquier otro día usando el patrón `day-01.webp` hasta `day-24.webp`. Se admiten WEBP, JPG, PNG y JPEG. Si la imagen no existe, la carta conserva su título, texto y decoración sin dejar un marco roto.

## Comprobación si una foto no aparece

Asegúrate de que la ruta no haya quedado duplicada. Correcto:

`CalendarIO/assets/day-images/day-02.webp`

Incorrecto:

`CalendarIO/assets/day-images/assets/day-images/day-02.webp`

Las fotos personales están excluidas de Git porque el repositorio es público. Manténlas en tu copia local.
