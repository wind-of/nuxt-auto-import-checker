import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  declaration: true,
  failOnWarn: false,
  entries: [
    {
      input: 'src/index',
      name: 'module'
    }
  ],
  externals: [
    '@nuxt/kit',
    '@nuxt/schema',
    '@vue/compiler-sfc',
    '@babel/parser',
    '@babel/types',
    'fs',
    'path'
  ]
})