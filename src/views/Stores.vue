<template>
  <div
    class="min-h-screen flex flex-col text-gray-900
           bg-gradient-to-br from-white via-green-50 to-gray-100"
  >
    <AppHeader />

    <main class="flex-grow">
      <section class="max-w-6xl mx-auto px-4 py-14">
        <h2 class="text-3xl font-bold mb-6">Zoznam obchodov</h2>

        <div class="bg-white/70 border border-gray-200 rounded-xl p-6 mb-8">
          <div class="flex gap-3">
            <input
              v-model="newStore"
              class="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-white/70"
              placeholder="Názov nového obchodu"
            />
            <button
              @click="addStore"
              class="px-4 py-2 rounded-lg bg-green-600 text-white
                     hover:bg-green-700 transition"
            >
              Pridať
            </button>
          </div>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <StoreCard
            v-for="s in store.stores"
            :key="s.id"
            :shop="s"
            @detail="goToDetail"
            @edit="editStore"
            @delete="deleteStore"
          />
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script lang="ts">
import { useStores } from '../stores/useStores'
import StoreCard from '../components/StoreCard.vue'
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'

export default {
  name: 'Stores',

  components: {
    AppHeader,
    AppFooter,
    StoreCard
  },

  data() {
    return {
      newStore: '' as string
    }
  },

  computed: {
    store() {
      return useStores()
    }
  },

  methods: {
    addStore() {
      if (!this.newStore.trim()) return
      this.store.addStore(this.newStore)
      this.newStore = ''
    },

    editStore(id: number, newName: string) {
      this.store.editStore(id, newName)
    },

    deleteStore(id: number) {
      this.store.deleteStore(id)
    },

    goToDetail(id: number) {
      this.$router.push(`/stores/${id}`)
    }
  }
}
</script>
