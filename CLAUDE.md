# The Wine Loft · instrucciones para Claude

Este proyecto es una **página estática**: `index.html` + `datos.js` + `main.js` + `styles.css` + `assets/img`.
**No tiene build, no tiene framework, no tiene package.json, no tiene variables de entorno.**

## Cómo se publica (desde noviembre de 2026)
- El código está en GitHub: **thewineloft7/thewineloft**, rama **`main`**.
- **Vercel publica solo cada `git push` a `main`** en https://thewineloft.vercel.app (tarda alrededor de 1 minuto).
  No hace falta la CLI de Vercel ni `vercel --prod`.
- Cuando el equipo pide un cambio en la página, se hace, se prueba y se sube a `main` sin esperar otro OK:
  que el cambio aparezca solo en la web es justamente lo que quieren.
  Excepción: si piden una **muestra** («no lo subas todavía», «armame una muestra»), no se toca `main`:
  se trabaja en otra rama o en una página aparte, y se sube recién cuando lo digan.
- Para confirmar que ya está publicado:
  `curl -s https://api.github.com/repos/thewineloft7/thewineloft/commits/<sha>/status`
  → `state: "success"` y «Deployment has completed». (vercel.app puede estar bloqueado desde la terminal; la API de GitHub no.)
- Si se cambia `main.js`, `styles.css` o `datos.js`, subir el número `?v=AAAAMMDDn` en todos los `?v=` de `index.html` (son cuatro).
- Antes de editar, `git fetch` y partir de `origin/main` (puede haber cambios de otras sesiones).

## Qué NO hacer
- No crear `package.json`, no instalar frameworks, no "modernizar" nada.
- No mover `index.html` a una subcarpeta (`public/`, `dist/`, `src/`): tiene que quedar en la raíz.
- No borrar `vercel.json`, `.vercelignore`, `.gitignore`, `.htaccess` ni `_headers`.
- Los datos de la página (precios, vinos, fotos, textos, WhatsApp, fechas) se editan en `datos.js`.
  `main.js` y `styles.css` se tocan solo si el cambio pedido lo necesita (por ejemplo, una sección nueva).
- `datos.js` y `LEEME.txt` tienen BOM UTF-8 (y `LEEME.txt` fin de línea CRLF): conservarlos al guardar.
- No inventar datos del negocio (precios, teléfonos, vinos): si falta uno, preguntar.

## Dónde está cada cosa en `datos.js`
- Parte 2: el mes (cierre de reservas el 6, `proximaCaja`, `descuentoProxima`).
- Parte 3: WhatsApp, alias de Mercado Pago, `combos` (Caja Reserva, Caja Clásica y dúos, con foto y vinos).
- 3 B `encargue` («¿Te gustó un vino de una caja anterior?», con `precio` y `precio6` = cada botella llevando la caja de 6),
  3 B bis `stock` (vacío = la sección no se ve), 3 C `espumantes`, 3 D `bodegas` (logos en `assets/img/bodegas`).
- Parte 6: textos de cada sección. `mensajes`: lo que se escribe en WhatsApp.
- Fotos nuevas: a `assets/img` en `.webp`; si una foto cambia, mejor con **nombre nuevo** (así nadie ve la vieja guardada).
- La guía para el dueño es `LEEME.txt` (partes 6, 6 B y 6 C): actualizarla si cambia cómo se edita algo.

## Verificación después de publicar
1. La URL tiene que mostrar «¿Sos mayor de 18 años?» y, al aceptar, la tienda (carrusel, cajas, dúos, por encargue, espumantes, bodegas).
2. Probar en celular (390 px de ancho) lo que se cambió; sin errores en la consola.
3. Si se tocó el pedido: el mensaje de WhatsApp tiene que salir completo y el carrito vaciarse al terminar.

## Dominio propio (.com.ar)
Está explicado paso a paso en `LEEME.txt`, parte 9 C. Resumen: en Vercel → proyecto → Settings → Domains → Add; en NIC.ar delegar a `ns1.vercel-dns.com` y `ns2.vercel-dns.com`.

## Si algo falla
- Deployó pero se ve la versión vieja → recargar fuerte o ventana de incógnito. Vercel no cachea el HTML ni el JS (ver `vercel.json`).
- El estado en GitHub dice `failure` → revisar el último commit (un error de sintaxis en `datos.js` deja la página en blanco: probar con `node --check`).
- Vercel dice que el plan Hobby no permite uso comercial → el sitio vende, así que lo correcto es el plan Pro (USD 20/mes) o, gratis, **Cloudflare Pages** (ver `LEEME.txt`, parte 9 D).
