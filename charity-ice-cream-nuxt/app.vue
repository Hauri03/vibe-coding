<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// App-level configuration
useHead({
  titleTemplate: '%s - Sweet Scoops for a Cause',
  meta: [
    { name: 'description', content: 'Join us in making a difference, one delicious scoop at a time!' }
  ]
})
</script>

<style>
/* Global app styles are handled in assets/css/main.css */
</style>