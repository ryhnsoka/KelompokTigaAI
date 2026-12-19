# Kode RapiKan

## `android/`

Salinan aman dari pohon sumber Android terbaru di `D:\rapikan-android` (file bertanggal 11 Desember 2026).

Yang disertakan:

- `app/src/main/assets/` — aplikasi WebView (HTML/CSS/JS), manifest PWA, service worker, ikon
- `app/src/main/java/com/rapikan/app/` — MainActivity, RapiKanBridge, AlarmScheduler, AlarmReceiver, BootReceiver
- `app/src/main/res/` — ikon launcher dan resource XML
- `app/src/main/AndroidManifest.xml`
- `app/build.gradle`, `build.gradle`, `settings.gradle`, `gradle.properties`, Gradle wrapper

Yang **sengaja tidak** disertakan:

| File | Alasan |
|---|---|
| `keystore.properties` | Berisi lokasi & kredensial keystore |
| `local.properties` | Path Android SDK milik komputer pengembang |
| `.gradle/`, `build/`, `app/build/`, `.idea/` | Artefak build/IDE, besar dan tidak perlu |
| `*.jks`, `storepass.txt` | Kunci penandatanganan rilis |

Untuk membangun:

```powershell
# Buat local.properties (tidak diunggah):
# sdk.dir=C\:\\path\\ke Android\\Sdk

.\gradlew.bat assembleDebug
```

Build release memerlukan keystore sendiri melalui `keystore.properties`.

## Versi sumber

- `D:\rapikan-android` (11 Des) = versi terbaru, disalin ke sini.
- `D:\rapikan-android - Copy` (30 Nov) = snapshot lama; HTML-nya sama dengan APK debug 30 Nov.

## Backend

Sumber backend terbaru berada di:

`C:\Users\HP\Downloads\rapikan-final-integrated\rapikan-backend`

Backend itu **tidak** disalin ke sini karena berisi:

- `.dev.vars` dan `.dev.vars.e2e` (rahasia),
- email admin pribadi di beberapa konfigurasi/script,
- `node_modules`, `.wrangler`, dan state lokal.

Backend Node lama ada di `C:\Users\HP\Documents\Default Project\backend` dan juga tidak disalin karena `payment/sumopod.js` memuat API key serta `data.json` berisi data pembeli.

Ringkasan arsitektur ada di `../LAPORAN-PROGRES.md` dan `../KONSEP-BISNIS-TERBARU.md`.
