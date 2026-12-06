# ay_tefa

La página funciona con HTML, CSS y JavaScript sin dependencias externas.

## Escuchar

Abre `index.html` y pulsa reproducir. Toca la onda para cambiar de posición o abre **Letra** y elige una frase para escucharla desde su inicio. Los controles permiten saltar diez segundos, silenciar el audio y activar la repetición.

## Desplegar en Vercel

1. En [Vercel](https://vercel.com/new), importa el repositorio `FelipeUCC898/ay_tefa` desde GitHub y selecciona la rama `main`.
2. Usa **Other** como framework y deja la raíz del repositorio (`./`) como directorio del proyecto. Deja vacío el comando de compilación y conserva la salida predeterminada.
3. Revisa quién tendrá acceso al sitio y pulsa **Deploy** cuando quieras publicarlo.

El WAV y la letra se sirven como archivos estáticos. Quien tenga acceso a la página podrá descargarlos. La etiqueta `noindex` solicita que los buscadores omitan la página, pero no restringe el acceso.

## Archivos

- `ay_tefa_song.wav` conserva el audio original. En `lyrics.srt` se ajustaron los tiempos de las 32 frases a la voz grabada, sin cambiar el texto. Las entradas se anticipan aproximadamente una décima de segundo para facilitar la lectura.
- `datos.js` contiene las 32 entradas del SRT en milisegundos y las alturas de la onda. El reproductor usa esta copia para funcionar también al abrir el HTML directamente. Si corriges el SRT, actualiza también las entradas en `datos.js`.
- `reproductor.js` consulta el tiempo del audio para mostrar cada frase desde su inicio hasta su fin.
- `estilos.css` y `corazon.svg` definen la presentación.

[Configuración de compilación de Vercel](https://vercel.com/docs/builds/configure-a-build)
