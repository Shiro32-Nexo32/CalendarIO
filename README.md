# CalendarIO · Un diciembre para Lara

Calendario de Adviento estático, cerrado y sin dependencias externas. Está hecho con HTML, CSS y JavaScript nativos.

## Incluye
- 24 puertas con desbloqueo diario según la fecha local del ordenador.
- Progreso guardado en el navegador mediante `localStorage`.
- 12 sorpresas y 12 días de recuerdos, siguiendo el orden fijado.
- Interfaz pixel art original con ambientación de pueblo invernal.
- Sonido ambiental de campanillas y efectos generados con Web Audio después de la primera interacción.
- Diseño adaptable a escritorio y móvil.
- Ruleta de maquillaje animada con resultado fijo: eyeliner.

## Ejecutar
1. Descarga el repositorio en ZIP desde GitHub.
2. Extrae completamente el ZIP en una carpeta normal del ordenador. No abras el HTML desde la vista previa del ZIP.
3. Abre `index.html` con Opera (o el navegador que vaya a utilizar Lara).
4. Para volver al calendario, abre siempre ese mismo `index.html` desde la misma carpeta y con el mismo perfil del navegador.

No hace falta instalar nada, arrancar un BAT, abrir PowerShell ni tener conexión a Internet.

El calendario está preparado para diciembre de 2026. Las puertas se habilitan según la fecha local del ordenador. Los días anteriores siguen disponibles.

## Guardado
El progreso se guarda en el almacenamiento local del navegador. En páginas abiertas directamente como archivos (`file://`), los navegadores no garantizan de forma uniforme cómo se conserva ese almacenamiento. Por eso, antes de entregar el calendario, hay que hacer una prueba real en el navegador de Lara:

1. Abre `index.html`.
2. Abre una puerta disponible.
3. Cierra completamente el navegador.
4. Vuelve a abrir el mismo `index.html` desde la misma carpeta.
5. Comprueba que la puerta sigue marcada como descubierta.

Utiliza siempre el mismo navegador y perfil, evita la navegación privada y no borres los datos del navegador. No muevas ni renombres la carpeta después de empezar a usar el calendario. El progreso no se sincroniza entre dispositivos. Si esa prueba no conserva el estado en Opera, habrá que cambiar a un origen local estable; no conviene dar por garantizado el guardado sin probarlo.

## Fotografías personales
Las fotografías NO se guardan en este repositorio. El repositorio es público y cualquier archivo que se suba podría ser visible. Añade las fotos solo a `assets/photos/` en tu copia local. Consulta `assets/photos/README.md` para los nombres esperados.

## Preparar el paquete para Lara
Una vez que hayas añadido las fotografías a `assets/photos/`, selecciona la carpeta completa de CalendarIO en el Explorador de archivos, haz clic derecho y elige **Comprimir en archivo ZIP** (en Windows 11 puede aparecer en **Comprimir en > Archivo ZIP**). Comprueba que el ZIP contiene `index.html`, las carpetas `css`, `js`, `assets/images` y `assets/photos`.

## Contenido fijo
Los textos y sorpresas están en `js/content.js`. No existe ningún panel de edición para la persona que recibe el calendario.
