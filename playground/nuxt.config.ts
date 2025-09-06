export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: [
    '../src/index'
  ],
  
  componentChecker: {
    enabled: true,
    verbose: true,
    showAutoImported: true,
    showRegistered: true,
    showUnknown: true
  }
})
