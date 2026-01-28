<template>
  <div class="bg-white/70 border border-gray-200 rounded-xl p-4">
    <div v-if="!isEditing">
      <p class="font-semibold">Rating: {{ review.rating }} ⭐</p>
      <p class="text-gray-700">{{ review.text }}</p>

      <div class="mt-3 flex gap-2">
        <button
          @click="startEdit"
          class="px-3 py-2 rounded-lg border border-gray-300
                 bg-white/60 hover:bg-white transition text-sm"
        >
          Upraviť
        </button>

        <button
          @click="$emit('delete', review.id)"
          class="px-3 py-2 rounded-lg border border-red-200
                 text-red-700 bg-white/60 hover:bg-white transition text-sm"
        >
          Zmazať
        </button>
      </div>
    </div>

    <div v-else>
      <div class="flex gap-3">
        <select
          v-model="localRating"
          class="border border-gray-300 rounded-lg px-3 py-2 bg-white/70"
        >
          <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
        </select>

        <input
          v-model="localText"
          class="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-white/70"
        />

        <button
          @click="saveEdit"
          class="px-4 py-2 rounded-lg bg-green-600 text-white
                 hover:bg-green-700 transition text-sm"
        >
          Uložiť
        </button>
      </div>

      <button
        @click="cancelEdit"
        class="mt-2 text-sm text-gray-600 hover:underline"
      >
        Zrušiť
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from 'vue'
import type { Review } from '../stores/useStores'

export default {
  name: 'ReviewCard',

  props: {
    review: {
      type: Object as PropType<Review>,
      required: true
    }
  },

  data() {
    return {
      isEditing: false as boolean,
      localRating: 5 as number,
      localText: '' as string
    }
  },

  methods: {
    startEdit() {
      this.isEditing = true
      this.localRating = this.review.rating
      this.localText = this.review.text
    },

    cancelEdit() {
      this.isEditing = false
      this.localText = ''
    },

    saveEdit() {
      if (!this.localText.trim()) return
      this.$emit('edit', this.review.id, this.localRating, this.localText)
      this.isEditing = false
      this.localText = ''
    }
  }
}
</script>
