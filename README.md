# El adviento de Mony 💗

Un calendario de adviento interactivo, romántico y juguetón: **24 sorpresas** que se desbloquean del 1 al 24 de diciembre. Web, celular y PWA instalable, con arte SVG animado hecho a mano, sonido, confeti, colección de sellos, carta y línea de tiempo.

Todo funciona **sin internet** después de la primera carga.

---

## Cómo verlo

### Opción fácil (computadora)
Abre `index.html` con doble clic (Chrome o Edge). Funciona de inmediato; solo la instalación/offline necesita un servidor.

### Opción recomendada (celular + PWA real)
Los service workers requieren `http://` o `https://` (no `file://`). Elige una:

**A) Servidor local en tu computadora**
```bash
python -m http.server 8000
```
Entra desde tu celular (misma red Wi-Fi) a `http://TU-IP:8000`.

**B) Ya está publicado en GitHub Pages (gratis) 🎉**

**URL:** https://laloaleman18.github.io/adviento-mony/

Para probar todas las sorpresas: https://laloaleman18.github.io/adviento-mony/?preview=1

Cuando hagas cambios, súbelos con:

```bash
git add -A && git commit -m "cambios" && git push
```

GitHub Pages se actualiza solo en un minuto. (El repo es público: es necesario para que Page sea gratis.)

Con HTTPS ya podrás instalarlo:

- **Android / Chrome:** menú ⋮ → *Instalar aplicación* (o el botón “Instalar app” arriba).

### iPhone (paso a paso)

1. Abre el link **en Safari**. Si te llegó por WhatsApp, toca `⋯` → *Abrir en Safari* (no funciona desde el navegador interno de WhatsApp ni desde Chrome).
2. Toca el botón **Compartir** (un cuadrito con una flecha apuntando arriba; abajo en la pantalla).
3. Desliza hacia abajo en el menú y elige **“Agregar a pantalla de inicio”**.
4. Confirma **Agregar**. Ya aparece el icono *Adviento Mony* en la pantalla de inicio.
5. **Ábrelo desde ese icono** (no desde Safari) para que funcione como app y offline.

Dentro de la web aparece un recordatorio rosado con estos pasos cuando se abre desde un iPhone. Para las notificaciones, abre la app desde la pantalla de inicio y toca la 🔔; si no pide permiso, ve a *Ajustes → Notificaciones → Adviento Mony* y actívalas. Recuerda: el aviso de las 8 pm solo suena mientras la app esté abierta.

---

## Ver todas las sorpresas ahora mismo (para probar)

Agrega `?preview=1` al final de la dirección:

```
index.html?preview=1
http://localhost:8000/?preview=1
```

Esto desbloquea los 24 días sin cambiar la fecha ni borrar tu progreso. **Quítalo cuando se lo des a Mony** para que el desbloqueo por fecha real funcione.

Si ya abriste las 24 sorpresas con `?preview=1`, siguen marcadas como abiertas aunque quites el parámetro (el progreso se guarda en el navegador). Para empezar de cero, entra una vez a:

```
https://laloaleman18.github.io/adviento-mony/?reset=1
```

Eso borra tu progreso y te devuelve a la URL limpia. Hazlo **solo en tu navegador**, nunca en el de ella.

---

## ¿Cómo se desbloquean los regalos?

Por defecto **hay que esperar**: el regalo del día N se abre solo el **N de diciembre a las 00:00 (hora local)**. No se puede abrir antes picándole; si lo intente, aparece un aviso bonito diciéndole cuándo será. Una vez abierto, puede volver a picarle cuando quiera para releerlo.

Solo con `?preview=1` se pueden abrir todos de inmediato, y es exclusivamente para que lo pruebes tú.

---

## Lo que incluye

- 🌸 **24 regalos** con ilustraciones SVG animadas: rosas, Takis, tacos, uvas verdes, cajeta latte, girasoles, cerditos, The Office (Pam y Jim), lilis, luna de Zoe, dulces, aguachile, cocadas, fuze tea, Polito Asado, Kirby, Chips Fuego, la fecha del 27 de abril, apodos, “te amoo” y un gran final.
- 🔒 **Desbloqueo por fecha real**: el día N se abre el N de diciembre a las 00:00 (hora local).
- 💾 **Progreso guardado**: los regalos abiertos se recuerdan en este dispositivo.
- 🎟️ **Colección**: 24 sellos coleccionables que se van llenando.
- 💌 **Carta personal** firmada por **Lalo**, con todos sus gustos y apodos.
- 📺 **The Office**: en el día 9 son **Pam y Jim** (con sus tazas y todo).
- 🎵 **Botón “Escuchar juntos”** en los días de *Your Love* y *Luna de Zoe* cuando pegues los links en `CONFIG.songs`.
- 🥹 **Nosotros**: línea de tiempo (27 abril, 11 junio, adviento) y chips de cosas que le encantan.
- ⏱️ **Contador en vivo**: días, horas, minutos y segundos para la próxima sorpresa (se actualiza cada segundo).
- 🔔 **Recordatorio diario a las 8 pm**: botón con campana en la barra superior. Pide permiso y avisa una vez al día mientras la app esté abierta (limitación de los navegadores: no pueden notificar con la app cerrada).
- 🔊 **Sonido opcional**: campanitas generadas con Web Audio (sin archivos de audio).
- ✨ **Confeti, pétalos flotantes, corazones y destellos**.
- 📱 **Responsive** y accesible (teclado, `prefers-reduced-motion`, etiquetas ARIA).
- 📴 **Offline** gracias al service worker.

---

## Personalizar

Todo lo editable está al inicio de `app.js`:

- `CONFIG.herName` → el nombre (por defecto “Mony”).
- `CONFIG.yourName` → tu nombre (ya está puesto **Lalo**).
- `CONFIG.nicknames` → los apodos.
- `GIFTS` → título, mensaje y cupón de cada día.
- `LIKES` → los chips de cosas que le gustan.

Los colores y fuentes están en `:root` al inicio de `styles.css`.

Si cambias los textos, sube el número de versión del caché en `sw.js` (por ejemplo `v2` → `v3`) para que se vean los cambios en dispositivos que ya lo visitaron.

Las canciones se activan pegando los links en `CONFIG.songs` de `app.js`; aparece un botón “♫ Escuchar juntos” en los días 4 y 13.

---

## Estructura

```
index.html            Estructura de las 5 vistas + modal
styles.css            Diseño, animaciones y responsive
app.js                Ilustraciones SVG, 24 regalos y lógica
manifest.webmanifest  Datos de instalación de la PWA
sw.js                 Caché offline
icons/                Iconos 192 y 512
tools/make_icons.py   Generador de iconos (opcional)
```

Hecho con amor para Mony. **Te amoo.** 💗
