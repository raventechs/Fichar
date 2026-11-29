# FichAR

Reloj de fichaje en el celular (RavenTechs). PWA en un solo archivo: entrada, break y salida, validación de zona solo al marcar y panel del dueño.

## Archivos
- `index.html`: la app. Sin configurar Firebase corre en modo demo con datos de ejemplo.
- `muestrario.html`: muestrario en vivo de pantalla doble (dueño + empleado) para mostrar a clientes. Se abre desde el menú oculto o directo en fichar.raventechsapp.com/muestrario.html.
- `sw-fichar.js`: service worker (instalable y abre sin señal).
- `firestore.rules`: reglas para el proyecto propio (futuro).
- `reglas-bloque-legalar.rules`: bloque temporal para agregar a las reglas de LegalAR.
- `firebase.json`: para publicar las reglas con Firebase CLI (opcional).
- `manifest.json`, `icon-*.png`: instalación como app.
- `CNAME`: dominio fichar.raventechsapp.com (GitHub Pages).

## ⚠️ Temporal: corre dentro del proyecto Firebase de LegalAR
Por falta de cuota, FichAR usa el proyecto `legalar` con colecciones propias (`fichar_*`).
- Reglas: pegar `reglas-bloque-legalar.rules` DENTRO de las reglas de LegalAR (no reemplazarlas).
- Migración pendiente: crear proyecto `fichar`, cambiar `FB` en `index.html`, poner `PREF=''`, publicar `firestore.rules` y copiar los datos de `fichar_*`.

## Puesta en marcha (proyecto propio)
1. En `index.html`, completar `FB` con la config del proyecto Firebase y `ADMIN_EMAIL` con el mail del administrador.
2. En Firebase: Authentication → activar Google. Firestore → crear base.
3. En `firestore.rules`, reemplazar `TU_MAIL_ADMIN` y publicar las reglas.
4. Agregar fichar.raventechsapp.com en Authentication → Settings → Authorized domains.

## Plan
Prueba 14 días. Arranque $90.000 + $5.000 por empleado por mes (mínimo 5). Ajuste trimestral por IPC. Si no se paga se bloquea el acceso, nunca se borran datos.

## Muestrario en vivo (pantalla doble)
Herramienta de venta: la misma app abierta dos veces (dueño arriba, empleado abajo en celular; lado a lado con marco de teléfono en desktop). Lo que se marca en una vista aparece al instante en la otra. Tocar la barra de una vista la amplía; "Ver las dos" vuelve. Botones: Reiniciar demo, pantalla completa, tema.
- Nunca usa Firebase ni datos reales: corre en modo demo con claves propias de localStorage (`fichar_muestra_*`), sin tocar la sesión real del teléfono.

### Contrato del muestrario (para llevarlo a otra app)
1. Copiar `muestrario.html` y cambiar solo el bloque `CONFIG` (logo, clave, textos, vistas).
2. En la app, leer `?muestra=1&vista=<id>&tema=<dark|light>`:
   - `muestra=1` fuerza modo demo (sin Firebase) y usa una clave de localStorage aparte para los datos compartidos (`<clave>_datos`) y otra por vista (`<clave>_<vista>`).
   - Según `vista`, entrar con el rol correspondiente y ocultar el `header` (el marco ya muestra el rol).
3. Al guardar datos: escribir la clave compartida, avisar por `BroadcastChannel` y `parent.postMessage({<app>:'muestra',tipo:'marca'|'sync',vista,txt}, location.origin)`.
4. Escuchar `storage`/`BroadcastChannel` para recargar los datos y redibujar, y `message` del shell (`{<app>:'shell',tema}`) validando `event.origin`.
