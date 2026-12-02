# SHOWCASE360 — Un museo para habitar

[Visitar el museo](https://yefersonDcas.github.io/Umbral-SHOWCASE360/)

Landing de un museo conceptual en español con arquitectura WebGL, tres salas, seis obras originales y visita guiada. Implementada en HTML, CSS y JavaScript sin compilación. Three.js 0.160.1 se sirve localmente bajo su licencia MIT.

Doble clic en `Abrir English.5.cmd` para iniciar la muestra en tu equipo y abrir el navegador. La direccion local es http://127.0.0.1:4173/English.5/. Para cerrarla, doble clic en `Cerrar English.5.cmd`. Requiere Node.js (ya instalado en este equipo); no necesita instalar dependencias.

Tambien puedes usar `npm run local` y `npm run stop`. El servidor solo escucha en la interfaz local del equipo y se mantiene activo hasta que lo cierres. `npm run dev` lo ejecuta en primer plano. La carpeta `dist/` contiene la pagina y sus recursos.

Recorrido: arrastrar para mirar; WASD, flechas o controles en pantalla para caminar. Las obras abren una ficha. Los botones de sala permiten recorrer todo el museo sin depender del teclado. La colección permanece accesible sin WebGL; se incluye una vista arquitectónica 2D como alternativa. El sonido ambiente solo comienza al activarlo.

Idioma: el selector ES / EN de la cabecera y del recorrido cambia el contenido entre español e inglés sin reiniciar la visita. La preferencia se guarda localmente en `umbral-language`; si el almacenamiento no está disponible, el selector sigue funcionando durante la sesión. El idioma inicial es español.

Las seis obras abren fichas de presentación de SHOWCASE360: Órbita (empresa), Pliegue (mercado objetivo), Silencio (producto o servicio), Horizonte (marketing), Encuentro (información financiera) y Eco (objetivos futuros). La información aportada está disponible en inglés y español. Los paneles permiten desplazar los textos largos y conservan visibles los controles de navegación.

SVG originales creados para este proyecto. Fuentes DM Sans e Italiana de Google Fonts, con alternativas locales. Sin cuentas, formularios ni almacenamiento de información personal.
