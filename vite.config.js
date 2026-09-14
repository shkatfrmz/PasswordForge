export default {
  server: {
    host: '0.0.0.0',
    allowedHosts: ['.monkeycode-ai.online', '.technochase.com'],
  },
  preview: {
    allowedHosts: ['.monkeycode-ai.online', '.technochase.com'],
  },
  build: {
    target: 'es2020',
  },
};