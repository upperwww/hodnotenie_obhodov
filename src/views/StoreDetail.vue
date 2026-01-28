<template>
  <div
    class="min-h-screen flex flex-col text-gray-900
           bg-gradient-to-br from-white via-green-50 to-gray-100"
  >
    <AppHeader />

    <main class="flex-grow">
      <section class="max-w-4xl mx-auto px-4 py-14">
        <div v-if="shop" class="bg-white/70 border border-gray-200 rounded-xl p-6">
          <h2 class="text-3xl font-bold mb-4">{{ shop.name }}</h2>

          <div class="border-t border-gray-200 pt-4">
            <h3 class="font-semibold mb-3">Pridať recenziu</h3>

            <div class="flex gap-3">
              <select
                v-model="rating"
                class="border border-gray-300 rounded-lg px-3 py-2 bg-white/70"
              >
                <option disabled value="">Rating</option>
                <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
              </select>

              <input
                v-model="text"
                class="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-white/70"
                placeholder="Text recenzie"
              />

              <button
                @click="addReview"
                class="px-4 py-2 rounded-lg bg-green-600 text-white
                       hover:bg-green-700 transition"
              >
                Pridať
              </button>
            </div>
          </div>

          <div class="mt-6">
            <h3 class="font-semibold mb-3">
              Recenzie ({{ shop.reviews.length }})
            </h3>

            <div v-if="shop.reviews.length === 0" class="text-gray-600">
              Zatiaľ žiadne recenzie.
            </div>

            <div v-else class="space-y-3">
              <ReviewCard
                v-for="r in shop.reviews"
                :key="r.id"
                :review="r"
                @edit="editReview"
                @delete="deleteReview"
              />
            </div>
          </div>

          <button
            @click="$router.push('/stores')"
            class="mt-6 text-green-700 font-semibold hover:underline"
          >
            ← Späť
          </button>
        </div>

        <div v-else class="text-gray-700">
          Obchod neexistuje.
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script lang="ts">
import { useStores, type Shop } from '../stores/useStores'
import ReviewCard from '../components/ReviewCard.vue'
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'

export default {
  name: 'StoreDetail',
  props: ['id'],

  components: {
    AppHeader,
    AppFooter,
    ReviewCard
  },

  data() {
    return {
      rating: '' as string,
      text: '' as string
    }
  },

  computed: {
    store() {
      return useStores()
    },

    shop(): Shop | undefined {
      return this.store.stores.find(s => s.id === Number(this.id))
    }
  },

  methods: {
    addReview() {
      if (!this.shop) return
      if (!this.rating) return
      if (!this.text.trim()) return

      this.store.addReview(this.shop.id, Number(this.rating), this.text)

      this.rating = ''
      this.text = ''
    },

    editReview(reviewId: number, newRating: number, newText: string) {
      if (!this.shop) return
      this.store.editReview(this.shop.id, reviewId, newRating, newText)
    },

    deleteReview(reviewId: number) {
      if (!this.shop) return
      this.store.deleteReview(this.shop.id, reviewId)
    }
  }
}
</script>
