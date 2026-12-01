import { createRequire } from 'node:module'

import { defineMain } from '@storybook/vue3-vite/node'

const require = createRequire(import.meta.url)
const vueBundler = require.resolve('vue/dist/vue.esm-bundler.js')

export default defineMain({
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: '@storybook/vue3-vite',
  async viteFinal(config) {
    config.resolve ??= {}
    const alias = config.resolve.alias
    config.resolve.alias = {
      ...(alias && !Array.isArray(alias) ? alias : {}),
      // Absolute path so Vite does not alias `vue/dist/...` a second time and
      // does not discover that bare path mid-test (that reload fails the test setup import).
      vue: vueBundler,
    }
    config.optimizeDeps ??= {}
    const include = new Set(config.optimizeDeps.include ?? [])
    include.add('vue')
    config.optimizeDeps.include = [...include]
    return config
  },
})
