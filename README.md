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
Abre `index.html` en Opera, Chrome o Edge. No se necesita instalar nada ni tener conexión a Internet.

El calendario está preparado para diciembre de 2026. Las puertas se habilitan según el reloj local del ordenador. Los días anteriores siguen disponibles.

## Guardado
El progreso se guarda en el almacenamiento local del navegador y del perfil donde se abre el archivo. No se sincroniza entre equipos. No borres los datos del sitio ni uses navegación privada.

Al abrir HTML directamente mediante `file://`, el almacenamiento local puede variar entre navegadores. Se debe probar en el navegador que vaya a utilizar Lara antes de entregar.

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
