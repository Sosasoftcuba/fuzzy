============================================================
 fuzzy - Sitio web de manualidades (con chenilla)
============================================================

Aquí tienes el sitio completo dentro de la carpeta
fuzzy/. Todo es estático (HTML + CSS + JS) y se abre con solo
doble-clic en index.html, sin instalar nada.

------------------------------------------------------------
 CÓMO PROBARLO EN LOCAL
------------------------------------------------------------

Opción A) La más fácil:
   1. Descomprime el ZIP.
   2. Entra a la carpeta fuzzy/.
   3. Doble clic en index.html -> se abre en tu navegador
      (recomendado Firefox 115 de Windows 7).

Opción B) Si quieres probarlo como si estuviera online
   (necesario para que funcione el service worker / PWA,
    y para ver el reloj en zona horaria Caracas):
   Abre una terminal dentro de la carpeta fuzzy/ y usa:

     python -m http.server 8000

   Luego abre en el navegador: http://localhost:8000/

   Con este método podrás instalar el sitio como app en Android
   (botón "Añadir a pantalla de inicio" en Chrome/Firefox móvil).

------------------------------------------------------------
 ESTRUCTURA DE CARPETAS
------------------------------------------------------------
fuzzy/
 +-- index.html             -> Página de inicio (patrón de diseño)
 +-- articulos.html         -> Lista de productos (foto izq, detalles der)
 +-- acerca.html            -> Acerca de fuzzy
 +-- contacto.html          -> Formulario de contacto
 +-- manifest.webmanifest    -> Configuración PWA
 +-- service-worker.js      -> Cache offline (PWA)
 +-- robots.txt
 +-- sitemap.xml
 +-- llms.txt                -> Resumen del sitio para IAs
 +-- README.txt              -> Este archivo
 +-- css/
 |   +-- estilo.css          -> Estilos del sitio (sistema de diseño)
 +-- js/
 |   +-- carrusel.js         -> Cambia el banner cada 10 segundos
 |   +-- fecha.js            -> Reloj en vivo (zona Caracas)
 |   +-- navegacion.js       -> Menú móvil + resaltado de página activa
 |   +-- galeria.js          -> Cambia foto principal al pulsar miniaturas
 |   +-- register-sw.js      -> Registra el service worker (PWA)
 +-- productos/
 |   +-- producto-01.html ... producto-08.html  (8 páginas)
 +-- imagenes/
     +-- productos/          -> Ilustraciones SVG de los 8 productos
     +-- gif/                -> 5 slides del carrusel
     +-- iconos/             -> logo.svg, logos PNG, iconos de redes, previa

------------------------------------------------------------
 DISEÑO: INDEX COMO PATRÓN
------------------------------------------------------------
El index.html es la página patrón. Todas las demás páginas
(articulos, producto, acerca, contacto) reutilizan la misma
cabecera, el mismo pie de página y el mismo sistema de estilos
(css/estilo.css).

- Cabecera: logo fuzzy + navegación + reloj Caracas.
- Pie: redes sociales, navegación, contacto, copyright.
- Botón flotante "Instalar app" (aparece si el navegador lo soporta).

------------------------------------------------------------
 PÁGINA ARTÍCULOS
------------------------------------------------------------
articulos.html muestra la lista completa de los 8 productos.
Cada producto se presenta como una fila horizontal:
  - Foto a la izquierda (280px).
  - Detalles a la derecha: categoría, título, descripción,
    lista de características y botones de acción.
En móvil, la fila se apila verticalmente (foto arriba, detalles abajo).

------------------------------------------------------------
 PÁGINA PRODUCTO
------------------------------------------------------------
Cada página producto-NN.html presenta un solo producto con:
  - Galería de fotos destacadas: foto principal grande + 4 miniaturas.
    Al pulsar una miniatura, la foto principal cambia (galeria.js).
  - Descripciones: título, categoría, descripción larga.
  - Tabla de características (dimensiones, colores, etc.).
  - Lista de materiales.
  - Botones de contacto (WhatsApp / volver al catálogo).
  - Productos relacionados al final.

------------------------------------------------------------
 PRODUCTOS (8, ampliables)
------------------------------------------------------------
01. Llaveros de chenilla
02. Lamparitas
03. Flores artesanales sueltas
04. Flores artesanales con base
05. Lamparitas con soporte
06. Colgantes decorativos
07. Marco de fotos decorado
08. Porta-retratos

Los productos 01-05 están marcados como "Destacado" en la portada.

Para añadir más productos en el futuro, ver la sección
"Cómo añadir más productos" en llms.txt.

------------------------------------------------------------
 COMPATIBILIDAD
------------------------------------------------------------
- Navegador objetivo: Firefox 115 sobre Windows 7.
- Móvil objetivo: Samsung con Android 8.
- Todo el HTML/CSS/JS usa sintaxis compatible con esos navegadores.
- El sitio funciona offline una vez cacheado por el service worker.

------------------------------------------------------------
 ZONA HORARIA DEL RELOJ
------------------------------------------------------------
El reloj de la cabecera muestra la hora de Caracas (Venezuela)
usando Intl.DateTimeFormat con timeZone America/Caracas.
No necesita internet: lo calcula el navegador.

------------------------------------------------------------
 PUBLICACIÓN
------------------------------------------------------------
URL: https://sosasoftcuba.github.io/fuzzy

Sube el contenido de fuzzy/ a tu repositorio de GitHub Pages.
Soporte técnico: Grupo Sosa·Soft·Cuba.

Cualquier ajuste que necesites, dime.
