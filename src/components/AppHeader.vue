<template>
  <header class="pt-6">
    <div class="max-w-6xl mx-auto px-4 flex justify-between items-center">
      <h1 class="text-2xl font-bold tracking-wide">
        Rate<span class="text-green-600">Nest</span>
      </h1>

      <nav class="space-x-6 text-sm font-medium">
        <router-link to="/" class="hover:text-green-600">Home</router-link>
        <router-link to="/stores" class="hover:text-green-600">Obchody</router-link>
        <router-link to="/about" class="hover:text-green-600">O projekte</router-link>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AppHeader'
}
</script>
