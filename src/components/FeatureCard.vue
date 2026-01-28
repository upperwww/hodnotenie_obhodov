<template>
  <div
    class="bg-white/70 backdrop-blur border border-gray-200
           p-6 rounded-xl text-center hover:shadow-sm transition"
  >
    <div class="text-3xl mb-4">
      {{ icon }}
    </div>

    <h3 class="font-semibold text-lg mb-2">
      {{ title }}
    </h3>

    <p class="text-gray-600 text-sm">
      {{ text }}
    </p>
  </div>
</template>

<script lang="ts">
export default {
  name: 'FeatureCard',

  props: {
    icon: { type: String, required: true },
    title: { type: String, required: true },
    text: { type: String, required: true }
  }
}
</script>
