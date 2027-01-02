<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.fr.md">Français</a> · <strong>Español</strong>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="84" height="84" alt="Image Discreet Mode · Icono">
</p>

<h1 align="center">Image Discreet Mode</h1>

<p align="center">
  Atenúa las imágenes de una página y vuelve a ver con claridad solo la que te interesa. Image Discreet Mode recuerda tus preferencias para cada sitio.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode" alt="Versión estable v1.3.0"></a> <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1"><img src="https://img.shields.io/github/v/release/7mentori/Image-Discreet-Mode?include_prereleases&amp;label=preview" alt="Versión preliminar v1.3.1-rc.1"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.0/Image-Discreet-Mode.v1.3.0.7z">Versión estable · v1.3.0 · 7z</a></strong> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip">Versión preliminar · v1.3.1-rc.1 · ZIP</a> &nbsp; · &nbsp; <a href="https://github.com/7mentori/Image-Discreet-Mode/releases">Todas las versiones</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/stable-dark-chrome-es.png">
    <img src="screenshots/stable-light-chrome-es.png" width="920" alt="Panel estable con opacidad de imagen al 30 % y controles rápidos abiertos">
  </picture>
</p>

<p align="center">
  <em>Versión estable v1.3.0 · La montaña está fijada a plena opacidad. El mar se mantiene al 30 %. Las capturas muestran la extensión en Chrome for Testing con un artículo local de ejemplo e ilustraciones originales.</em>
</p>

[Instalar en Chrome](#instalar-en-chrome) · [Ajustar todo un sitio](#ajustar-todo-un-sitio) · [Examinar una imagen](#examinar-una-imagen) · [Ajustes del panel](#ajustes-del-panel) · [Límites](#límites) · [Preguntas frecuentes](#preguntas-frecuentes) · [Desarrollo y pruebas](#desarrollo-y-pruebas) · [Historial](#historial) · [Autor y licencia](#autor-y-licencia)

## Instalar en Chrome

Chrome de escritorio debe admitir Manifest V3 y permitir la carga de extensiones descomprimidas. Ambas versiones usan JavaScript y CSS independientes de la arquitectura del procesador. Para navegar no hace falta compilar ni instalar Node.js.

1. Extrae el **7z estable** con una herramienta compatible o usa el **ZIP del código fuente**. Para probar el nuevo panel, elige el **ZIP de la versión preliminar**. Conserva una sola versión en una carpeta permanente.
2. Abre `chrome://extensions/` y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y selecciona la carpeta que contiene directamente `manifest.json`. Recarga las páginas abiertas.

[Código fuente ZIP · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip) · [Notas de versión · v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [Notas de versión · v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)

> Para actualizar una copia local, sustituye los archivos en la carpeta original, pulsa el icono de recarga de la extensión y actualiza la página.

## Ajustar todo un sitio

Pasa el cursor por el borde derecho para abrir el panel. Arrastra la barra de título para moverlo. Pulsa el icono de la barra de herramientas de Chrome para mostrar u ocultar el panel.

| Control | Resultado |
| --- | --- |
| **Ocultar, atenuar, desenfocar o cambiar la escala** | Cambia el aspecto de las imágenes sin perder su espacio en la página. La escala de grises se aplica a toda la página. |
| **Ajuste rápido de opacidad** | Pulsa **♦** en la versión estable o **◐** en la preliminar. Arrastra la ventana donde quieras. **−** atenúa las imágenes y **+** las hace más visibles, incluso con el panel contraído. |
| **Restablecer** | Recupera la visibilidad, la opacidad, el desenfoque y la escala originales. Conserva el ajuste de escala de grises. |
| **Desactivar en este sitio** | Desactiva el panel y los efectos para este nombre de host. Pulsa el icono de la barra de herramientas para reactivarlos. |

## Examinar una imagen

**Pruébalo en una galería.** Ajusta la opacidad de las imágenes al **30 %** y haz clic derecho en el botón circular de la primera foto. Solo esa foto recuperará su aspecto original.

<p align="center">
  <img src="screenshots/pin-chrome-es.png" width="660" alt="La primera imagen está fijada a plena opacidad, la segunda está atenuada y los controles flotantes aparecen arriba a la derecha">
  <br><em>Ajuste de la opacidad del sitio con el panel contraído</em>
</p>

Con las imágenes atenuadas, desenfocadas u ocultas, pasa el cursor por una imagen y usa el botón circular de la esquina superior derecha.

- **Mantén pulsado el botón izquierdo** para ver la imagen. Suéltalo para recuperar el efecto.
- **Haz clic derecho** para fijar la imagen. Repite el gesto para soltarla.
- **Gira la rueda** sobre el botón para cambiar solo la opacidad de esa imagen. Desactiva la ocultación y suelta la imagen para ver el cambio. Recargar la página o cambiar la opacidad del sitio borra los ajustes individuales de opacidad.

<p align="center">
  <img src="screenshots/preview-wheel-chrome-es.png" width="660" alt="Indicador de la versión preliminar al 50 % en el mar y control del sitio al 30 %">
  <br><em>En la versión preliminar, un paso de rueda hacia arriba cambia esta imagen del 30 % al 50 %. El control flotante sigue mostrando el 30 % del sitio.</em>
</p>

### Niveles de opacidad

El ajuste es más preciso cerca de cero. El punto medio aplica el 8 % de la opacidad original.

| Posición | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Opacidad relativa (%) | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## Ajustes del panel

La versión estable muestra chino tradicional si el navegador está en chino e inglés en los demás casos. La versión preliminar permite elegir inglés, chino tradicional, chino simplificado, japonés, coreano y español. Si el navegador está en francés, la interfaz usa el inglés.

Los efectos se guardan localmente por nombre de host. El tema, la opacidad del panel, la posición y visibilidad de los controles rápidos y el idioma de la versión preliminar se comparten entre sitios.

<p align="center">
  <img src="screenshots/preview-settings-chrome-es.png" width="850" alt="Panel oscuro de la versión preliminar con selector de idioma, tema, opacidad del panel y opacidad de imagen al 30 %">
  <br><em>Versión preliminar · v1.3.1-rc.1</em>
</p>

## Límites

- Se procesan las imágenes, los botones de imagen y algunos fondos CSS de la página principal. Se excluyen los marcos, los vídeos, los elementos canvas y algunos fondos complejos.
- Las imágenes pueden descargarse o aparecer brevemente antes de que se carguen los ajustes. La extensión mejora la comodidad visual sin bloquear las solicitudes de red.

## Preguntas frecuentes

**¿Cómo recupero el panel?**

Abre una página HTTP o HTTPS normal y pulsa el icono de la barra de herramientas para mostrar el panel o reactivar el sitio. Recarga las pestañas que ya estaban abiertas durante la instalación.

**¿Por qué vuelve un ajuste anterior?**

En la versión 1.3.0, un elemento reutilizado puede conservar la imagen fijada y la opacidad individual puede persistir tras restablecer los efectos. Recarga la página para borrar ambos ajustes. La versión preliminar corrige estos casos al detectar un cambio de origen o restablecer los efectos.

## Desarrollo y pruebas

El service worker transmite las órdenes de la barra de herramientas a la pestaña activa. Los scripts de contenido detectan imágenes nuevas, aplican los efectos y muestran el panel en un Shadow DOM. Chrome guarda las preferencias en su almacenamiento local.

Ejecuta la prueba de ajustes en la raíz del repositorio con Node.js 24. El segundo comando solo se aplica a la versión preliminar y usa Chrome con las API de la extensión simuladas.

```sh
node tests/settings.test.cjs
node tests/browser.cjs
```

[Reproducir las capturas](capture.cjs)

## Historial

- [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1) · Versión preliminar — Seis idiomas, indicadores de porcentaje, correcciones del restablecimiento y los controles deslizantes, y menos recorridos completos de la página.
- [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · Versión estable — Controles flotantes y ajustes individuales con la rueda.

[Historial completo](../CHANGELOG.md) · [Todas las versiones](https://github.com/7mentori/Image-Discreet-Mode/releases)

## Autor y licencia

Los commits de Git indican a Ronnie como autor. Propietario del repositorio · [7mentori](https://github.com/7mentori)

El repositorio no declara ninguna licencia.
