import fs from 'fs';
import path from 'path';

const root = process.cwd();
const androidResDir = path.join(root, 'android', 'app', 'src', 'main', 'res');
const standardIcon = path.join(root, 'public', 'pwa-512x512.png');
const maskableIcon = path.join(root, 'public', 'pwa-maskable-512x512.png');

if (!fs.existsSync(androidResDir)) {
  console.log('Android platform directory not found yet; skipping icon & theme setup.');
  process.exit(0);
}

// 1. Replace default Capacitor launcher icons with Know Your NCERT brand icons
const mipmapFolders = [
  'mipmap-mdpi',
  'mipmap-hdpi',
  'mipmap-xhdpi',
  'mipmap-xxhdpi',
  'mipmap-xxxhdpi',
];

for (const folder of mipmapFolders) {
  const targetDir = path.join(androidResDir, folder);
  if (!fs.existsSync(targetDir)) continue;

  if (fs.existsSync(standardIcon)) {
    fs.copyFileSync(standardIcon, path.join(targetDir, 'ic_launcher.png'));
    fs.copyFileSync(standardIcon, path.join(targetDir, 'ic_launcher_round.png'));
  }
  if (fs.existsSync(maskableIcon)) {
    fs.copyFileSync(maskableIcon, path.join(targetDir, 'ic_launcher_foreground.png'));
  }
}

// 2. Ensure adaptive icon background matches the dark #0A0A0B brand palette
const valuesDir = path.join(androidResDir, 'values');
fs.mkdirSync(valuesDir, { recursive: true });

const bgColorsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#0A0A0B</color>
</resources>
`;
fs.writeFileSync(path.join(valuesDir, 'ic_launcher_background.xml'), bgColorsXml);

// 3. Configure dark status bar & navigation bar colors matching Know Your NCERT
const colorsPath = path.join(valuesDir, 'colors.xml');
const colorsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#0A0A0B</color>
    <color name="colorPrimaryDark">#0A0A0B</color>
    <color name="colorAccent">#10B981</color>
</resources>
`;
fs.writeFileSync(colorsPath, colorsXml);

// 4. Configure dark launch splash & system bar styles (removes default Capacitor blue splash)
const stylesPath = path.join(valuesDir, 'styles.xml');
const stylesXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme" parent="Theme.AppCompat.Light.DarkActionBar">
        <item name="colorPrimary">@color/colorPrimary</item>
        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
        <item name="colorAccent">@color/colorAccent</item>
    </style>

    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:background">@null</item>
        <item name="android:windowBackground">@color/colorPrimary</item>
        <item name="android:statusBarColor">@color/colorPrimary</item>
        <item name="android:navigationBarColor">@color/colorPrimary</item>
    </style>

    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">@color/colorPrimary</item>
        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
        <item name="android:background">@color/colorPrimary</item>
    </style>
</resources>
`;
fs.writeFileSync(stylesPath, stylesXml);

// 5. Disable unused Facebook SDK in @capgo/capacitor-social-login to keep APK lightweight
const gradlePropsPath = path.join(root, 'android', 'gradle.properties');
if (fs.existsSync(gradlePropsPath)) {
  const existing = fs.readFileSync(gradlePropsPath, 'utf8');
  if (!existing.includes('socialLogin.facebook.include=')) {
    fs.appendFileSync(
      gradlePropsPath,
      '\n# Keep only Google Sign-In enabled in @capgo/capacitor-social-login\nsocialLogin.facebook.include=false\n'
    );
  }
}

console.log('Configured Android launcher icons, dark splash screen, and theme colors successfully.');
