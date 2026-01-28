<template>
  <div
    class="min-h-screen flex flex-col text-gray-900
           bg-gradient-to-br from-white via-green-50 to-gray-100"
  >
    <AppHeader />

    <main class="flex-grow flex items-center justify-center px-4">
      <section class="max-w-2xl text-center">
        <h2 class="text-3xl font-bold mb-6">
          O projekte RateNest
        </h2>

        <p class="text-gray-700">
          Táto aplikácia bola vytvorená ako prototyp
          bakalárskej práce.
        </p>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script lang="ts">
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'

export default {
  name: 'About',

  components: {
    AppHeader,
    AppFooter
  }
}
</script>
