<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
import { useHead } from '#imports'
import {
  BRAND_ALTERNATE_NAMES,
  BRAND_PROFILES,
  BRAND_URL,
  DEFAULT_OG_IMAGE,
  formatPageTitle,
  ORGANIZATION_ID,
  PUBLISHER_SCHEMA,
  SITE_DESCRIPTION,
  SITE_LOGO,
  SITE_NAME,
  SITE_URL
} from '~/utils/seo'
import { TEAM } from '~/utils/team'

const websiteSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: BRAND_ALTERNATE_NAMES,
  url: BRAND_URL,
  publisher: PUBLISHER_SCHEMA
})

// Full organization entity; publishers elsewhere reference it through ORGANIZATION_ID
const organizationSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: BRAND_ALTERNATE_NAMES,
  url: BRAND_URL,
  logo: { '@type': 'ImageObject', url: SITE_LOGO },
  description: SITE_DESCRIPTION,
  sameAs: BRAND_PROFILES,
  member: TEAM.map((member) => ({
    '@type': 'Person',
    name: member.name,
    jobTitle: member.role,
    sameAs: [member.linkedin]
  }))
})

/**
 * Set up head metadata
 */
useHead({
  titleTemplate: (title) => formatPageTitle(title),
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' }
  ],
  meta: [
    { name: 'description', content: SITE_DESCRIPTION },
    { name: 'theme-color', content: 'rgb(250,250,250)' }
  ],
  script: [
    {
      key: 'website-schema',
      type: 'application/ld+json',
      innerHTML: websiteSchema
    },
    {
      key: 'organization-schema',
      type: 'application/ld+json',
      innerHTML: organizationSchema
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
  description: SITE_DESCRIPTION,
  ogDescription: SITE_DESCRIPTION,
  ogImage: useShareImage()(DEFAULT_OG_IMAGE),
  ogUrl: SITE_URL
})
</script>

<style lang="scss">
@use '@/assets/style/base.css';
</style>
