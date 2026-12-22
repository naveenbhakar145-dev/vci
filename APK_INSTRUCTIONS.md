# VCI PWA — APK / Android Testing Instructions

You do **not** strictly need an APK to test this on Android. It is a Progressive Web App (PWA), so you can install it directly from Chrome. However, if you want a real `.apk` file, follow Option 1 below.

---

## Option 1: Test on Android WITHOUT an APK (Recommended, fastest)

Your PWA is already installable via Chrome’s “Add to Home Screen”.

1. **Host the files online** (free options):
   - GitHub Pages
   - Netlify Drop (drag & drop the `vci-app` folder)
   - Vercel
   - Firebase Hosting

   Example: `https://vci-career.netlify.app/`

2. **On your Android phone**, open Chrome and visit the hosted URL.

3. Chrome will show an **“Add VCI to Home Screen”** prompt, or you can tap the 3-dot menu → **Add to Home screen**.

4. The app icon appears on your home screen and opens full-screen (standalone mode), works offline, and looks like a native app.

> No APK needed. This is the standard PWA installation method on Android.

---

## Option 2: Create a real APK using PWA Builder (Microsoft)

PWA Builder can wrap your PWA into an APK/AAB without you writing Android code.

### Steps

1. **Zip your project**  
   Compress the `d:\office\vci-app` folder contents (all HTML, CSS, JS, manifest, icons, etc.) into `vci-app.zip`.

2. **Go to PWA Builder**  
   Open https://www.pwabuilder.com/ in Chrome/Edge on your PC.

3. **Enter your PWA URL** (if hosted) or upload the ZIP file.

4. Click **Package your PWA**.

5. Select **Android** → choose **APK** (or AAB for Play Store).

6. Click **Download** to get your `vertex-career-institute.apk`.

7. **Install on Android:**
   - Transfer the APK to your phone (USB, WhatsApp, Drive, etc.).
   - On the phone: Settings → Security → Enable **Install from unknown sources** (or “Allow installing apps from this source” for Chrome/File Manager).
   - Open the APK file and tap **Install**.
   - Open the VCI app from your app drawer.

---

## Option 3: Build a WebView APK with Capacitor (advanced)

If you want full control and your own signing:

1. Install Node.js, then:
   ```bash
   cd d:\office\vci-app
   npm init -y
   npm install @capacitor/core @capacitor/android
   npx cap init com.vci.app "Vertex Career Institute"
   npx cap add android
   npx cap copy
   npx cap open android
   ```
2. In Android Studio, build → Generate Signed Bundle / APK.

---

## Quick Demo Credentials (Admin Login)

- Email: `admin@vci.com`
- Password: `admin123`

---

## Project files ready for APK wrapping

```
d:\office\vci-app/
├── index.html
├── courses.html
├── admission.html
├── contact.html
├── register.html
├── admin-login.html
├── admin-dashboard.html
├── manifest.json   <-- PWA metadata (required for APK wrapping)
├── sw.js           <-- Service worker (offline support)
├── css/style.css
├── js/app.js
└── icons/
    ├── icon-192.svg
    └── icon-512.svg
```

**Manifest check:** `manifest.json` already has `display: standalone`, valid icons, theme color, and start URL — all required for PWA → APK conversion.

---

If you host the site and share the URL, I can help you verify the PWA install prompt and manifest setup from here.