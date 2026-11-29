// https://nuxt.com/docs/api/configuration/nuxt-config
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { imageMeta } from 'image-meta'

// Pixel sizes of every share image, keyed by public path, so pages can emit
// og:image:width/height. An article has its own image only if it appears here.
const shareImagePaths = [
  '/og-default.png',
  ...readdirSync('public/articles')
    .filter((name) => existsSync(`public/articles/${name}/image.webp`))
    .map((name) => `/articles/${name}/image.webp`),
  ...readdirSync('public/events').map((file) => `/events/${file}`)
]
const shareImageSizes: Record<string, [number, number]> = {}
for (const path of shareImagePaths) {
  const { width, height } = imageMeta(readFileSync(`public${path}`))
  if (width && height) shareImageSizes[path] = [width, height]
}

const isDevelopment = process.env.NODE_ENV === 'development'
const allowedOrigins = [
  'https://bridgingthegap.eu.com',
  ...(isDevelopment ? ['http://localhost:3000', 'http://127.0.0.1:3000'] : [])
]

export default defineNuxtConfig({
  nitro: {
    compressPublicAssets: true,
    preset: 'node-server'
  },

  compatibilityDate: '2024-04-03',

  css: ['~/assets/style/main.scss'],
  vite: {
    // nuxt-security's removeLoggers sets `esbuild.drop`, which Vite 8 (Rolldown/Oxc) ignores,
    // so console/debugger removal is configured on the Oxc minifier directly instead.
    build: {
      rolldownOptions: {
        output: {
          minify: {
            compress: {
              dropConsole: true,
              dropDebugger: true
            }
          }
        }
      }
    },
    optimizeDeps: {
      include: ['v-calendar', 'vue-recaptcha-v3', '@mdi/js', '@vueuse/core']
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler'
        }
      }
    }
  },

  security: {
    strict: true,
    // Handled by vite.build.rolldownOptions.output.minify above
    removeLoggers: false,
    nonce: true,
    sri: true,
    requestSizeLimiter: {
      maxRequestSizeInBytes: 100_000,
      maxUploadFileRequestInBytes: 100_000,
      throwError: true
    },
    corsHandler: false,
    rateLimiter: {
      tokensPerInterval: 150,
      interval: 300000,
      throwError: true
    },
    headers: {
      contentSecurityPolicy: {
        'img-src': [
          "'self'",
          'data:',
          'https://i.ytimg.com',
          'https://www.youtube.com',
          'www.youtube-nocookie.com'
        ],
        'script-src': [
          "'self'",
          "'unsafe-inline'",
          "'strict-dynamic'",
          "'nonce-{{nonce}}'",
          '*.youtube.com',
          'https://www.googletagmanager.com',
          'https://www.google.com',
          'https://www.gstatic.com',
          'www.youtube-nocookie.com'
        ],
        'connect-src': [
          "'self'",
          'https://www.google.com',
          'https://www.googletagmanager.com',
          'https://www.google-analytics.com',
          'https://*.google-analytics.com'
        ],
        'style-src': ["'self'", 'https:', "'unsafe-inline'"],
        'frame-src': [
          "'self'",
          'https://www.youtube.com',
          'https://www.youtube-nocookie.com',
          'https://www.google.com'
        ],
        'manifest-src': ["'self'"],
        'base-uri': ["'none'"],
        'form-action': ["'self'"],
        'frame-ancestors': ["'self'"],
        'object-src': ["'none'"],
        'script-src-attr': ["'none'"],
        'upgrade-insecure-requests': true
      },
      crossOriginEmbedderPolicy: 'unsafe-none',
      crossOriginOpenerPolicy: 'same-origin',
      permissionsPolicy: {
        camera: [],
        'display-capture': [],
        fullscreen: ['self', '"https://www.youtube.com"', '"https://www.youtube-nocookie.com"'],
        autoplay: ['self', '"https://www.youtube.com"', '"https://www.youtube-nocookie.com"'],
        'encrypted-media': [
          'self',
          '"https://www.youtube.com"',
          '"https://www.youtube-nocookie.com"'
        ],
        accelerometer: ['self', '"https://www.youtube.com"', '"https://www.youtube-nocookie.com"'],
        gyroscope: ['self', '"https://www.youtube.com"', '"https://www.youtube-nocookie.com"'],
        'picture-in-picture': [
          'self',
          '"https://www.youtube.com"',
          '"https://www.youtube-nocookie.com"'
        ],
        geolocation: [],
        microphone: []
      }
    }
  },

  runtimeConfig: {
    recaptchaSecretKey: '',
    recipientEmail: '',
    userToImpersonate: '',

    public: {
      recaptchaSiteKey: ''
    }
  },

  robots: {
    blockNonSeoBots: true,
    disallow: ['/*?*']
  },

  site: {
    url: 'https://bridgingthegap.eu.com',
    name: 'BridgingTheGap.eu.com'
  },

  sitemap: {
    sources: ['/api/__sitemap__/streams', '/api/__sitemap__/articles'],
    exclude: ['/unsubscribePage', '/issuedBadge']
  },

  seo: {
    canonicalLowercase: false,
    // twitter:card is added server-side instead (server/plugins/twitterCard.ts)
    automaticTwitterTags: false
  },

  devServer: {
    host: '127.0.0.1',
    port: 3000
  },

  devtools: {
    enabled: false
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  routeRules: {
    '/aboutTheProject': { redirect: { to: '/about', statusCode: 301 } },
    '/upcomingEvents': { redirect: { to: '/events', statusCode: 301 } },
    '/unsubscribePage': { robots: false },
    '/issuedBadge': { robots: false },
    '/api/**': {
      security: {
        rateLimiter: {
          tokensPerInterval: 30,
          interval: 60000,
          throwError: true
        },
        corsHandler: {
          origin: allowedOrigins,
          methods: ['GET', 'POST']
        }
      }
    }
  },

  experimental: {
    defaults: {
      nuxtLink: {
        trailingSlash: 'remove'
      }
    }
  },

  appConfig: {
    shareImageSizes
  },

  app: {
    pageTransition: { name: 'fade', mode: 'out-in' }
  },

  modules: [
    '@nuxt/eslint',
    'nuxt-security',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-seo-utils',
    'nuxt-mongoose',
    'nuxt-gtag',
    '@nuxt/scripts',
    '@nuxt/icon'
  ],

  gtag: {
    id: 'G-PTPGZG8THC',
    enabled: true,
    initMode: 'auto',
    config: {
      anonymize_ip: true,
      send_page_view: true,
      linker: {
        domains: ['bridgingthegap.eu.com']
      }
    }
  }
})
