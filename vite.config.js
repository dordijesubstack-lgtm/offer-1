import { defineConfig } from 'vite'
import { salon } from './src/salon.js'
import { render, theme, title, escape } from './src/render.js'
import { validate } from './src/contact.js'

const language = salon.defaultLanguage
const demo = salon.mode === 'demo'
validate(salon)
export default defineConfig({
  plugins: [
    {
      name: 'static-studio',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html
            .replace('__LANG__', language === 'sr' ? 'sr-Latn' : 'en')
            .replace('__TITLE__', () => escape(title(language)))
            .replace('__DESCRIPTION__', () => escape(salon.introduction[language]))
            .replace('__THEME__', () => theme)
            .replace('__LOGO__', () => escape(salon.brand.logo))
            .replace('__ROBOTS__', demo ? 'noindex, nofollow, noarchive' : 'index, follow')
            .replace('<!--studio-->', () => render(language))
        },
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: 'User-agent: *\n' + (demo ? 'Disallow: /\n' : 'Allow: /\n'),
        })
      },
    },
  ],
})
