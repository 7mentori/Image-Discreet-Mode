# Image Discreet Mode

[English](../README.md) · [繁體中文](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · **Español**

Atenúa las imágenes de una página y vuelve a ver con claridad solo la que te interesa. Image Discreet Mode recuerda tus preferencias para cada sitio.

**[Versión estable · v1.3.0 ZIP](https://github.com/7mentori/Image-Discreet-Mode/archive/refs/tags/v1.3.0.zip)**　 · 　[Versión preliminar · v1.3.1-rc.1 ZIP](https://github.com/7mentori/Image-Discreet-Mode/releases/download/v1.3.1-rc.1/Image-Discreet-Mode-v1.3.1-rc.1.zip)　 · 　Chrome Manifest V3

![Panel estable con opacidad de imagen al 30 % y controles rápidos abiertos](images/stable-es.png)

_Capturas de la extensión en funcionamiento en Chrome for Testing con un artículo local de ejemplo e ilustraciones originales. La imagen superior muestra la versión 1.3.0._

## Instalar en Chrome

1. Descarga el **ZIP del código fuente estable** de arriba y extráelo en una carpeta que vayas a conservar. Si prefieres probar el nuevo panel, elige el **ZIP de la versión preliminar**. Basta con una versión.
2. Abre `chrome://extensions/` y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y selecciona la carpeta que contiene directamente `manifest.json`. Recarga las páginas abiertas.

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

![La primera imagen está fijada a plena opacidad, la segunda está atenuada y los controles flotantes aparecen arriba a la derecha](images/pin-es.png)

Con las imágenes atenuadas, desenfocadas u ocultas, pasa el cursor por una imagen y usa el botón circular de la esquina superior derecha.

- **Mantén pulsado el botón izquierdo** para ver la imagen. Suéltalo para recuperar el efecto.
- **Haz clic derecho** para fijar la imagen. Repite el gesto para soltarla.
- **Gira la rueda** sobre el botón para cambiar solo la opacidad de esa imagen. Desactiva la ocultación y suelta la imagen para ver el cambio. Recargar la página o cambiar la opacidad del sitio borra los ajustes individuales de opacidad.

### Niveles de opacidad

El ajuste es más preciso cerca de cero. El punto medio aplica el 8 % de la opacidad original.

| Posición | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Opacidad relativa (%) | 0 | 1 | 2 | 4 | 6 | 8 | 10 | 20 | 30 | 50 | 100 |

## Ajustes del panel

La versión estable muestra chino tradicional si el navegador está en chino e inglés en los demás casos. La versión preliminar permite elegir inglés, chino tradicional, chino simplificado, japonés, coreano y español. Si el navegador está en francés, la interfaz usa el inglés.

Los efectos se guardan localmente por nombre de host. El tema, la opacidad del panel, la posición y visibilidad de los controles rápidos y el idioma de la versión preliminar se comparten entre sitios.

**Versión preliminar · v1.3.1-rc.1**

![Panel oscuro de la versión preliminar con selector de idioma, tema, opacidad del panel y opacidad de imagen al 30 %](images/panel-es.png)

## Límites

- Se procesan las imágenes, los botones de imagen y algunos fondos CSS de la página principal. Se excluyen los marcos, los vídeos, los elementos canvas y algunos fondos complejos.
- Las imágenes pueden descargarse o aparecer brevemente antes de que se carguen los ajustes. La extensión mejora la comodidad visual sin bloquear las solicitudes de red.

---

[Reproducir las capturas](capture.cjs) · [v1.3.0](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.0) · [v1.3.1-rc.1](https://github.com/7mentori/Image-Discreet-Mode/releases/tag/v1.3.1-rc.1)
