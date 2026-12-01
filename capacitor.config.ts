import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.jicfilms.app',
  appName: 'JIC Films',
  webDir: 'www',
  server: {
    url: 'https://jicfilims.tv',
    cleartext: false,
    allowNavigation: ['jicfilims.tv', '*.jicfilims.tv'],
  },
  ios: {
    contentInset: 'always',
    backgroundColor: '#000000',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#000000',
    },
  },
};

export default config;
