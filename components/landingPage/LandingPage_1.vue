<template>
  <LandingPageLandingLayout
    :page-id="1"
  >
    <h1 class="landing-title text-center flex flex-col items-center justify-center">
      <b style="font-size: min(4.3dvh, 13dvw)">Tame Your</b>
      <b style="font-size: min(5dvh, 15dvw)">Integrations</b>
      <b style="font-size: min(4.3dvh, 13dvw)">For Good</b>
    </h1>
    <div class="text-center flex flex-col items-center justify-center">
      <b style="font-size: min(3dvh, 6.5dvw)">Effective Enterprise</b>
      <b style="font-size: min(3dvh, 6.5dvw)">Application Integration</b>
    </div>
    <div class="text-center flex flex-col items-center justify-center">
      <div style="font-size: min(2dvh, 3.4dvw)">
        The training that provides the architectural foundations
      </div>
      <div style="font-size: min(2dvh, 3.4dvw)">
        you’ve always needed, but no one explained
      </div>
    </div>
    <div class="flex justify-center items-center">
      <img
        src="~/assets/landing/oreilly_screenshot.png"
        alt=""
        style="height: 100%; max-height: 20dvh"
      >
    </div>
    <div class="text-center flex flex-col items-center justify-center">
      <div style="font-size: min(2dvh, 3.4dvw)">
        Are you tired of integration "spaghetti"?
      </div>
      <div style="font-size: min(2dvh, 3.4dvw)">
        We’ll show you how to untangle the chaos and
      </div>
      <div style="font-size: min(2dvh, 3.4dvw)">
        build systems that truly collaborate, not collide
      </div>
    </div>
    <div
      class="flex justify-center"
      style="font-size: min(1.5dvh, 3.4dvw)"
    >
      <button
        type="button"
        class="bg-gray-200 border border-gray-500 p-3 rounded-lg dark:text-black"
      >
        <a
          href="#page_8"
          class="font-bold"
        >Be the first to know about the upcoming training!</a>
      </button>
    </div>
  </LandingPageLandingLayout>
</template>

<script setup lang="ts"></script>

<style scoped>
/* Keep the hero's original look; the h1 is there for document structure */
.landing-title {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
}
</style>
