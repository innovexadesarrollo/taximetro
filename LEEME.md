# Taxímetro Flota: app para el celular

App nativa para **Android y iPhone**. Sigue midiendo distancia y tiempo **con la pantalla bloqueada o con otra app abierta**, por ejemplo Waze o Google Maps. Funciona sola. El envío de reportes a tu sitio web es opcional (ver `taximetro-servidor`).

## Qué hay en esta carpeta

| Carpeta / archivo | Para qué sirve |
|---|---|
| `www/` | El taxímetro: pantalla, cálculo de tarifa y envío de reportes |
| `package.json`, `capacitor.config.json` | Convierten `www/` en app nativa (Capacitor 8) |
| `scripts/preparar-nativo.js` | Agrega los permisos de GPS en segundo plano a Android y iPhone |
| `.github/workflows/android.yml` | Construye el APK de Android automáticamente en GitHub |
| `assets/icon-only.png` | Ícono de la app |

## Android: obtener el APK (sin instalar nada en tu computador)

1. Crea una cuenta gratis en github.com y un repositorio **privado** nuevo.
2. Sube todo el contenido de esta carpeta, incluida la carpeta oculta `.github`. Lo más fácil es usar GitHub Desktop o arrastrar los archivos en la web.
3. En el repositorio, entra a **Actions** → "Construir APK Android". Corre solo al subir los archivos; también puedes presionar **Run workflow**.
4. Espera unos 5 a 8 minutos. Al terminar, abajo en **Artifacts**, descarga `taximetro-flota-apk` (un .zip con `app-debug.apk`).

**Alternativa con Android Studio** (Node 22 o superior): `npm install` → `npm run android` → `npm run iconos` → `npx cap open android` → *Build → Build APK*.

## Android: instalar en cada teléfono

1. Pasa el `app-debug.apk` al teléfono (WhatsApp, correo, Drive o cable) y ábrelo.
2. Acepta "Permitir instalar apps de esta fuente".
3. Abre la app. Acepta la ubicación y luego, en los ajustes de la app, elige **"Permitir todo el tiempo"**. Acepta también las notificaciones.
4. **Quita el ahorro de batería para la app**: Ajustes → Apps → Taxímetro Flota → Batería → "Sin restricciones". En Xiaomi, Huawei, Oppo y Samsung activa también "Inicio automático" o "No optimizar". Sin esto, algunos teléfonos cortan el GPS cuando la pantalla está apagada.

Durante un viaje aparece la notificación **"Taxímetro en servicio"**. Mientras la notificación esté visible, el taxímetro sigue midiendo.

## iPhone

Apple no permite instalar apps por archivo. Se necesita:

- Un Mac con Xcode.
- Una cuenta de Apple Developer Program (pago anual).

Pasos: `npm install` → `npm run ios` → `npm run iconos` → `npx cap open ios`. En Xcode, elige tu equipo en *Signing* y en *Capabilities* confirma "Background Modes → Location updates". Luego distribuye la app a los conductores con **TestFlight**.

En el iPhone, el conductor debe dar la ubicación **"Siempre"**.

## Configurar en el teléfono (pestaña Ajustes)

- **Patente y conductor.**
- **Tarifa**: bajada de bandera, valor por tramo, metros por tramo (200) y segundos por tramo (60). Los valores de ejemplo son $500 y $200; pon tu tarifa real.
- **Reportes (opcional)**: dirección `https://tusitio.cl/flota/api.php`, la clave de flota y cada cuánto enviar. Toca "Probar conexión".

## Cómo cobra

- Al iniciar el viaje se cobra la bajada de bandera.
- Después se suma un tramo cada vez que se completan 200 m **o** 60 s, lo que ocurra primero. Al cobrar un tramo, ambos contadores vuelven a cero.
- Detenido (semáforo o taco), los segundos siguen sumando.
- La app descarta las lecturas de GPS imprecisas (más de ±35 m) y los saltos imposibles. Con el auto detenido, el temblor del GPS no suma metros.
- Si el teléfono se reinicia o se cierra la app en pleno viaje, al abrirla el viaje continúa con el tiempo correcto. Los metros recorridos con la app cerrada a la fuerza no se cuentan.
- Sin internet, los viajes se guardan en el teléfono y se envían cuando vuelve la señal.

## Cambiar algo de la app

Edita `www/index.html` y vuelve a subirlo a GitHub. Se construye un APK nuevo, que se instala encima del anterior sin perder los viajes guardados.
