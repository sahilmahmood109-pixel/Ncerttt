import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sahil.knowyourncert',
  appName: 'Know Your NCERT',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#0A0A0B',
    allowMixedContent: false,
  },
};

export default config;
