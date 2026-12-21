import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.alqari.lisan',
  appName: 'Lisan',
  webDir: 'dist',
  android: { allowMixedContent: false, minWebViewVersion: 111 },
  ios: { contentInset: 'never', preferredContentMode: 'mobile' },
}

export default config
