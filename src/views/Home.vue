<template>
  <div
    class="min-h-screen flex flex-col text-gray-900
           bg-gradient-to-br from-white via-green-50 to-gray-100"
  >
    <AppHeader />

    <main class="flex-grow flex flex-col items-center justify-center px-4">
      <section class="max-w-3xl text-center mt-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-6">
          Hodnotenie online obchodov
        </h2>

        <p class="text-gray-600 text-lg mb-10">
          RateNest je jednoduchá platforma na hodnotenie e-shopov
          založená na skúsenostiach zákazníkov.
        </p>

        <div class="flex justify-center gap-4">
          <button
            @click="goToStores"
            class="px-6 py-3 bg-green-600 text-white rounded-lg
                   hover:bg-green-700 transition"
          >
            Zobraziť obchody
          </button>

          <router-link
            to="/about"
            class="px-6 py-3 border border-gray-300 rounded-lg
                   hover:bg-white/60 transition"
          >
            O projekte
          </router-link>
        </div>
      </section>

      <section class="max-w-5xl grid md:grid-cols-3 gap-6 mt-24 w-full">
        <FeatureCard
          v-for="f in features"
          :key="f.title"
          :icon="f.icon"
          :title="f.title"
          :text="f.text"
        />
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script lang="ts">
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
import FeatureCard from '../components/FeatureCard.vue'

export default {
  name: 'Home',

  components: {
    AppHeader,
    AppFooter,
    FeatureCard
  },

  data() {
    return {
      features: [
        {
          icon: '⭐',
          title: 'Hodnotenia',
          text: 'Jednoduché hodnotenie online obchodov pomocou hviezdičiek.'
        },
        {
          icon: '📝',
          title: 'Recenzie',
          text: 'Používatelia môžu pridávať stručné textové recenzie.'
        },
        {
          icon: '📊',
          title: 'Prehľadnosť',
          text: 'Priemerné hodnotenie sa počíta automaticky.'
        }
      ]
    }
  },

  methods: {
    goToStores() {
      this.$router.push('/stores')
    }
  }
}
</script>
