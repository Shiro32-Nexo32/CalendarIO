# Imágenes opcionales de los 24 días

La página busca automáticamente una imagen dentro de esta carpeta al abrir cada sorpresa:

- Día 1: `day-01.jpg`, `day-01.png`, `day-01.webp` o `day-01.jpeg`
- Día 2: `day-02.jpg`, etc.
- …
- Día 24: `day-24.jpg`, etc.

Se admiten JPG, PNG, WEBP y JPEG. Si encuentra una imagen, se muestra **dentro de la ventana de la sorpresa**. Si no encuentra ninguna, desaparece el espacio de imagen y se conserva el título y el texto del día. Puedes poner imágenes en todos los días o solo en algunos.

## Ocho recuerdos ya adaptados

El paquete local `CalendarIO-personal-day-images.zip` incluye estas imágenes preparadas a partir de las fotos compartidas en el chat:

| Archivo | Recuerdo |
|---|---|
| `day-02.webp` | Selfie en el espejo, 10 meses |
| `day-04.webp` | Collage de recuerdos del primer aniversario |
| `day-06.webp` | Beso en la montaña, 2 años |
| `day-08.webp` | Antena entre la niebla |
| `day-10.webp` | Abrazo nocturno bajo las luces |
| `day-12.webp` | Frase y manos |
| `day-14.webp` | Retrato con vestido negro, Memories |
| `day-16.webp` | Recuerdo relacionado con Stardew Valley |

Para instalarlas, extrae el ZIP en la carpeta principal del proyecto (junto a `index.html`) y permite combinar `assets/day-images/`.

## Privacidad

Este repositorio es público. La carpeta `assets/day-images/*` está excluida de Git mediante `.gitignore`. Mantén las fotos en tu copia local y no las subas al repositorio público.
