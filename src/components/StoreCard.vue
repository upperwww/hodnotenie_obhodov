<template>
  <div class="bg-white/70 backdrop-blur border border-gray-200 rounded-xl p-6">
    <div v-if="!isEditing">
      <h3 class="text-lg font-semibold">{{ shop.name }}</h3>
    </div>

    <div v-else>
      <input
        v-model="localName"
        class="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white/70"
      />
    </div>

    <p class="text-sm text-gray-600 mt-1">
      Recenzie: {{ shop.reviews.length }}
    </p>

    <div class="mt-5 flex justify-between items-center">
      <button
        @click="$emit('detail', shop.id)"
        class="text-green-700 font-semibold hover:underline"
      >
        Zobraziť detail
      </button>

      <div class="flex gap-2">
        <button
          v-if="!isEditing"
          @click="startEdit"
          class="px-3 py-2 rounded-lg border border-gray-300 bg-white/60 hover:bg-white transition text-sm"
        >
          Upraviť
        </button>

        <button
          v-else
          @click="saveEdit"
          class="px-3 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition text-sm"
        >
          Uložiť
        </button>

        <button
          @click="$emit('delete', shop.id)"
          class="px-3 py-2 rounded-lg border border-red-200 text-red-700 bg-white/60 hover:bg-white transition text-sm"
        >
          Zmazať
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from 'vue'
import type { Shop } from '../stores/useStores'

export default {
  name: 'StoreCard',

  props: {
    shop: {
      type: Object as PropType<Shop>,
      required: true
    }
  },

  data() {
    return {
      isEditing: false as boolean,
      localName: '' as string
    }
  },

  methods: {
    startEdit() {
      this.isEditing = true
      this.localName = this.shop.name
    },

    saveEdit() {
      if (!this.localName.trim()) return
      this.$emit('edit', this.shop.id, this.localName)
      this.isEditing = false
      this.localName = ''
    }
  }
}
</script>
