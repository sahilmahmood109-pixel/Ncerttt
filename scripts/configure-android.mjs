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

// 5. Disable unused social providers & ensure sufficient Gradle heap for large NCERT assets
const gradlePropsPath = path.join(root, 'android', 'gradle.properties');
if (fs.existsSync(gradlePropsPath)) {
  let props = fs.readFileSync(gradlePropsPath, 'utf8');
  if (/^org\.gradle\.jvmargs=.*$/m.test(props)) {
    props = props.replace(/^org\.gradle\.jvmargs=.*$/m, 'org.gradle.jvmargs=-Xmx2048m');
  } else {
    props += '\norg.gradle.jvmargs=-Xmx2048m\n';
  }
  const providerFlags = [
    ['android.injected.testOnly', 'false'],
    ['socialLogin.google.include', 'true'],
    ['socialLogin.facebook.include', 'false'],
    ['socialLogin.apple.include', 'false'],
    ['socialLogin.twitter.include', 'false'],
  ];
  for (const [key, value] of providerFlags) {
    const lineRegex = new RegExp(`^${key.replace(/\./g, '\\.')}=.*$`, 'm');
    if (lineRegex.test(props)) {
      props = props.replace(lineRegex, `${key}=${value}`);
    } else {
      props += `\n${key}=${value}`;
    }
  }
  fs.writeFileSync(gradlePropsPath, `${props.trimEnd()}\n`);
}

// 6. Strip PWA service worker files & empty aistudio folder from native APK assets
const androidPublicDir = path.join(root, 'android', 'app', 'src', 'main', 'assets', 'public');
if (fs.existsSync(androidPublicDir)) {
  for (const entry of fs.readdirSync(androidPublicDir)) {
    if (entry === 'sw.js' || entry === 'registerSW.js' || entry.startsWith('workbox-')) {
      fs.rmSync(path.join(androidPublicDir, entry), { force: true });
    }
  }
  const aistudioAssetsDir = path.join(androidPublicDir, 'assets', 'aistudio');
  if (fs.existsSync(aistudioAssetsDir)) {
    fs.rmSync(aistudioAssetsDir, { recursive: true, force: true });
  }
  const androidIndexPath = path.join(androidPublicDir, 'index.html');
  if (fs.existsSync(androidIndexPath)) {
    const html = fs.readFileSync(androidIndexPath, 'utf8');
    const cleaned = html.replace(/<script[^>]*registerSW\.js[^>]*><\/script>\s*/gi, '');
    fs.writeFileSync(androidIndexPath, cleaned);
  }
}

// 7. Bump versionCode & versionName and configure signed non-debuggable release APK (v1+v2+v3)
const rawRunNumber = Number.parseInt(process.env.GITHUB_RUN_NUMBER || '', 10);
const versionCode = Number.isFinite(rawRunNumber) && rawRunNumber > 0 ? rawRunNumber : null;
const appGradlePath = path.join(root, 'android', 'app', 'build.gradle');
if (fs.existsSync(appGradlePath)) {
  let gradle = fs.readFileSync(appGradlePath, 'utf8');
  if (versionCode !== null) {
    gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
    gradle = gradle.replace(/versionName\s+"[^"]+"/, `versionName "1.0.${versionCode}"`);
    console.log(`Set Android versionCode=${versionCode}, versionName=1.0.${versionCode}`);
  }
  if (!gradle.includes('signingConfigs {') && /buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?\}\s*\}/.test(gradle)) {
    const signingBlock = `    signingConfigs {
        kynRelease {
            def ksPath = System.getenv('KYN_KEYSTORE_PATH') ?: "\${System.getProperty('user.home')}/.android/debug.keystore"
            storeFile file(ksPath)
            storePassword System.getenv('KYN_KEYSTORE_PASS') ?: 'android'
            keyAlias System.getenv('KYN_KEY_ALIAS') ?: 'androiddebugkey'
            keyPassword System.getenv('KYN_KEY_PASS') ?: 'android'
            enableV1Signing = true
            enableV2Signing = true
            enableV3Signing = true
            enableV4Signing = false
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.kynRelease
            debuggable false
            minifyEnabled false
            shrinkResources false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }`;
    gradle = gradle.replace(/buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?\}\s*\}/, signingBlock.trim());
    console.log('Configured signed release build (v1+v2+v3) using cached keystore.');
  }
  fs.writeFileSync(appGradlePath, gradle);
}

// 8. Wire Capgo SocialLogin activity result forwarding, audio playback & step-by-step hardware Back navigation
const mainActivityPath = path.join(
  root,
  'android',
  'app',
  'src',
  'main',
  'java',
  'com',
  'sahil',
  'knowyourncert',
  'MainActivity.java',
);
if (fs.existsSync(mainActivityPath)) {
  const mainActivityJava = `package com.sahil.knowyourncert;

import android.content.Intent;
import android.os.Bundle;
import android.util.Log;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginHandle;
import ee.forgr.capacitor.social.login.GoogleProvider;
import ee.forgr.capacitor.social.login.ModifiedMainActivityForSocialLoginPlugin;
import ee.forgr.capacitor.social.login.SocialLoginPlugin;

public class MainActivity extends BridgeActivity implements ModifiedMainActivityForSocialLoginPlugin {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = (bridge != null) ? bridge.getWebView() : null;
                if (webView == null) {
                    finish();
                    return;
                }
                webView.evaluateJavascript(
                    "(function(){if(typeof window.__kynHandleHardwareBack==='function'){return window.__kynHandleHardwareBack();}return 'fallback';})()",
                    value -> {
                        if (value != null && value.contains("exit")) {
                            finish();
                        } else if (value != null && value.contains("handled")) {
                            // Handled step-by-step in JS
                        } else if (webView.canGoBack()) {
                            webView.goBack();
                        } else {
                            finish();
                        }
                    }
                );
            }
        });
    }

    @Override
    public void onStart() {
        super.onStart();
        if (this.bridge != null) {
            WebView webView = this.bridge.getWebView();
            if (webView != null && webView.getSettings() != null) {
                webView.getSettings().setMediaPlaybackRequiresUserGesture(false);
                webView.getSettings().setSupportZoom(false);
                webView.getSettings().setBuiltInZoomControls(false);
                webView.getSettings().setDisplayZoomControls(false);
            }
        }
    }

    @Override
    public void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);

        if (requestCode >= GoogleProvider.REQUEST_AUTHORIZE_GOOGLE_MIN && requestCode < GoogleProvider.REQUEST_AUTHORIZE_GOOGLE_MAX) {
            PluginHandle handle = (getBridge() != null) ? getBridge().getPlugin("SocialLogin") : null;
            if (handle == null) {
                Log.i("Google Activity Result", "SocialLogin plugin handle is null");
                return;
            }
            Plugin plugin = handle.getInstance();
            if (!(plugin instanceof SocialLoginPlugin)) {
                Log.i("Google Activity Result", "SocialLogin plugin instance is not SocialLoginPlugin");
                return;
            }
            ((SocialLoginPlugin) plugin).handleGoogleLoginIntent(requestCode, data);
        }
    }

    @Override
    public void IHaveModifiedTheMainActivityForTheUseWithSocialLoginPlugin() {}
}
`;
  fs.writeFileSync(mainActivityPath, mainActivityJava);
}

// 9. Ensure Android 13+ POST_NOTIFICATIONS permission for heads-up top notifications
const manifestPath = path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  if (!manifest.includes('android.permission.POST_NOTIFICATIONS')) {
    manifest = manifest.replace(
      '</manifest>',
      '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n</manifest>',
    );
    fs.writeFileSync(manifestPath, manifest);
    console.log('Added POST_NOTIFICATIONS permission to AndroidManifest.xml');
  }
}

console.log('Configured Android launcher icons, dark splash screen, theme colors, SocialLogin hook, WebView audio playback, POST_NOTIFICATIONS permission, and step-by-step back navigation successfully.');
