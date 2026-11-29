<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
import { useHead } from '#imports'
import {
  BRAND_ALTERNATE_NAMES,
  BRAND_NAME,
  BRAND_URL,
  DEFAULT_OG_IMAGE,
  formatPageTitle,
  PUBLISHER_SCHEMA,
  SITE_NAME,
  SITE_URL
} from '~/utils/seo'

const websiteSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: BRAND_NAME,
  alternateName: BRAND_ALTERNATE_NAMES,
  url: BRAND_URL,
  publisher: PUBLISHER_SCHEMA
})

/**
 * Set up head metadata
 */
useHead({
  titleTemplate: (title) => formatPageTitle(title),
  link: {
    rel: 'icon',
    type: 'image/x-icon',
    href: '/favicon.png'
  },
  meta: [
    {
      name: 'description',
      content:
        'BridgingTheGap.eu.com is a collaboration of integration architects working together to create a simple guide to integration architecture'
    },
    { name: 'theme-color', content: 'rgb(250,250,250)' }
  ],
  script: [
    {
      key: 'website-schema',
      type: 'application/ld+json',
      innerHTML: websiteSchema
    }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

/**
 * SEO Meta Information
 */
useSeoMeta({
  title: SITE_NAME,
  ogTitle: SITE_NAME,
  ogSiteName: SITE_NAME,
  description:
    'BridgingTheGap.eu.com is a collaboration of integration architects working together to create a simple guide to integration architecture',
  ogDescription:
    'BridgingTheGap.eu.com is a collaboration of integration architects working together to create a simple guide to integration architecture',
  ogImage: useShareImage()(DEFAULT_OG_IMAGE),
  ogUrl: SITE_URL
})
</script>

<style lang="scss">
@use '@/assets/style/base.css';
</style>
