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

## Ejecutar (Windows, recomendado)
Haz doble clic en `start-calendar.bat`. Se abrirá el navegador en `http://127.0.0.1:8765/`. El servidor solo escucha en la propia máquina (loopback): no publica la web en Internet, no necesita conexión y no usa servicios externos. Mantén abierta la ventana de PowerShell mientras uses el calendario; ciérrala con Ctrl+C al terminar.

También puedes abrir `index.html` directamente, pero el guardado del navegador con archivos `file://` puede variar según el navegador. Para una entrega fiable, usa el lanzador.

El calendario está preparado para diciembre de 2026. Las puertas se habilitan según el reloj local del ordenador. Los días anteriores siguen disponibles.

## Guardado
El progreso se guarda en el almacenamiento local del navegador y del perfil donde se abre el calendario. Con el lanzador, el origen local es estable (`127.0.0.1:8765`) y el guardado funciona entre sesiones en el mismo navegador y ordenador. No se sincroniza entre equipos. No borres los datos del sitio ni uses navegación privada.

## Fotografías personales
Las fotografías NO se guardan en este repositorio. El repositorio es público y cualquier archivo que se suba podría ser visible. Añade las fotos solo a `assets/photos/` en tu copia local. Consulta `assets/photos/README.md` para los nombres esperados.

## Preparar el ZIP
Después de añadir las fotografías a tu copia local de la carpeta, ejecuta PowerShell:

```powershell
.\prepare-delivery.ps1
```

El paquete se creará en `dist/CalendarIO-Lara.zip`. Comprueba el ZIP antes de compartirlo.

## Contenido fijo
Los textos y sorpresas están en `js/content.js`. No existe ningún panel de edición para la persona que recibe el calendario.
