<template>
  <div>
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- About Section -->
    <AboutSection />
    
    <!-- Flavors Section -->
    <FlavorsSection />
    
    <!-- Donation Section -->
    <DonateSection />
    
    <!-- Contact Section -->
    <ContactSection />
    
    <!-- Order Modal -->
    <OrderModal 
      v-if="showOrderModal"
      :flavor="selectedFlavor"
      @close="closeOrderModal"
      @order-placed="handleOrderPlaced"
    />
  </div>
</template>

<script setup>
import { ref, provide, onMounted } from 'vue'

const showOrderModal = ref(false)
const selectedFlavor = ref(null)

const openOrderModal = (flavor) => {
  selectedFlavor.value = flavor
  showOrderModal.value = true
  document.body.style.overflow = 'hidden'
}

const closeOrderModal = () => {
  showOrderModal.value = false
  selectedFlavor.value = null
  document.body.style.overflow = 'auto'
}

const handleOrderPlaced = (orderData) => {
  closeOrderModal()
  // Handle order statistics update
  console.log('Order placed:', orderData)
}

// Provide order modal functions to child components
provide('openOrderModal', openOrderModal)

// Meta tags for SEO
useSeoMeta({
  title: 'Sweet Scoops for a Cause - Charity Ice Cream Event',
  description: 'Join us in making a difference, one delicious scoop at a time! Every ice cream purchase helps support our club\'s charitable initiatives.',
  ogTitle: 'Sweet Scoops for a Cause',
  ogDescription: 'Join our charity ice cream event and help make a difference in our community.',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image'
})

onMounted(() => {
  // Initialize page animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  // Observe all sections for animation
  const sections = document.querySelectorAll('section')
  sections.forEach(section => {
    section.classList.add('fade-in')
    observer.observe(section)
  })
})
</script>

<style scoped>
/* Page-specific styles if needed */
</style>