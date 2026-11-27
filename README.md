# FichAR

Reloj de fichaje en el celular (RavenTechs). PWA en un solo archivo: entrada, break y salida, validación de zona solo al marcar y panel del dueño.

## Archivos
- `index.html`: la app. Sin configurar Firebase corre en modo demo con datos de ejemplo.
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
