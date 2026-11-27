// Agrega a los proyectos nativos los permisos de ubicación en segundo plano.
// Se ejecuta después de "npx cap add android" y/o "npx cap add ios". Se puede correr varias veces.
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');

// ---------- Android ----------
const manifest = path.join(raiz, 'android/app/src/main/AndroidManifest.xml');
if (fs.existsSync(manifest)) {
  let xml = fs.readFileSync(manifest, 'utf8');
  const permisos = [
    'android.permission.ACCESS_COARSE_LOCATION',
    'android.permission.ACCESS_FINE_LOCATION',
    'android.permission.FOREGROUND_SERVICE',
    'android.permission.FOREGROUND_SERVICE_LOCATION',
    'android.permission.POST_NOTIFICATIONS',
    'android.permission.WAKE_LOCK',
  ];
  const faltan = permisos.filter(p => !xml.includes(`"${p}"`));
  if (faltan.length) {
    const lineas = faltan.map(p => `    <uses-permission android:name="${p}" />`).join('\n');
    xml = xml.replace(/<\/manifest>\s*$/, `${lineas}\n    <uses-feature android:name="android.hardware.location.gps" android:required="false" />\n</manifest>\n`);
    fs.writeFileSync(manifest, xml);
  }
  console.log('Android: permisos de ubicación listos' + (faltan.length ? ` (+${faltan.length})` : ''));
} else {
  console.log('Android: no existe la carpeta android (omitido)');
}

// ---------- iPhone ----------
const plist = path.join(raiz, 'ios/App/App/Info.plist');
if (fs.existsSync(plist)) {
  let xml = fs.readFileSync(plist, 'utf8');
  const claves = {
    NSLocationWhenInUseUsageDescription: '<string>El taxímetro usa el GPS para medir la distancia del viaje.</string>',
    NSLocationAlwaysAndWhenInUseUsageDescription: '<string>El taxímetro necesita el GPS con la pantalla bloqueada para seguir cobrando la distancia del viaje.</string>',
    NSLocationAlwaysUsageDescription: '<string>El taxímetro necesita el GPS con la pantalla bloqueada para seguir cobrando la distancia del viaje.</string>',
    UIBackgroundModes: '<array>\n\t\t<string>location</string>\n\t</array>',
  };
  let n = 0;
  for (const [k, v] of Object.entries(claves)) {
    if (xml.includes(`<key>${k}</key>`)) continue;
    xml = xml.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>${k}</key>\n\t${v}\n</dict>\n</plist>\n`);
    n++;
  }
  fs.writeFileSync(plist, xml);
  console.log('iPhone: permisos de ubicación listos' + (n ? ` (+${n})` : ''));
} else {
  console.log('iPhone: no existe la carpeta ios (omitido)');
}
