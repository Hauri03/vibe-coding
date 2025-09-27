<template>
  <section id="home" class="hero">
    <div class="hero-content">
      <h1 class="hero-title">Sweet Scoops for a Cause</h1>
      <p class="hero-subtitle">Join us in making a difference, one delicious scoop at a time!</p>
      <p class="hero-description">Every ice cream purchase helps support our club's charitable initiatives</p>
      <div class="hero-buttons">
        <button class="btn btn-primary" @click="scrollToSection('flavors')">
          <i class="fas fa-ice-cream"></i> Order Now
        </button>
        <button class="btn btn-secondary" @click="scrollToSection('about')">
          <i class="fas fa-heart"></i> Learn More
        </button>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-number" ref="scoopsCounter">{{ stats.scoops }}</span>
          <span class="stat-label">Scoops Sold</span>
        </div>
        <div class="stat">
          <span class="stat-number" ref="amountCounter">${{ stats.raised }}</span>
          <span class="stat-label">Raised</span>
        </div>
        <div class="stat">
          <span class="stat-number" ref="customersCounter">{{ stats.customers }}</span>
          <span class="stat-label">Happy Customers</span>
        </div>
      </div>
    </div>
    <div class="hero-image">
      <div class="ice-cream-stack">
        <div class="ice-cream-scoop strawberry"></div>
        <div class="ice-cream-scoop vanilla"></div>
        <div class="ice-cream-scoop chocolate"></div>
        <div class="ice-cream-cone"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue'

const scrollToSection = inject('scrollToSection')

const stats = ref({
  scoops: 0,
  raised: 0,
  customers: 0
})

const scoopsCounter = ref(null)
const amountCounter = ref(null)
const customersCounter = ref(null)

const animateCounter = (element, target, duration = 2000) => {
  const start = 0
  const increment = target / (duration / 16)
  let current = start
  
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      current = target
      clearInterval(timer)
    }
    element.textContent = Math.floor(current)
  }, 16)
}

onMounted(() => {
  // Initialize counter animations
  setTimeout(() => {
    stats.value.scoops = 500
    stats.value.raised = 2500
    stats.value.customers = 150
    
    animateCounter(scoopsCounter.value, 500)
    animateCounter(amountCounter.value, 2500)
    animateCounter(customersCounter.value, 150)
  }, 500)

  // Parallax effect
  const handleScroll = () => {
    const scrolled = window.pageYOffset
    const hero = document.querySelector('.hero')
    const heroContent = document.querySelector('.hero-content')
    const heroImage = document.querySelector('.hero-image')
    
    if (hero && scrolled < hero.offsetHeight) {
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`
      }
      if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`
      }
    }
  }

  window.addEventListener('scroll', handleScroll)
  
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
})
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  padding: 100px 20px 50px;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="ice-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23ice-pattern)"/></svg>');
  opacity: 0.3;
}

.hero-content {
  flex: 1;
  max-width: 600px;
  z-index: 2;
  position: relative;
}

.hero-title {
  font-family: 'Fredoka One', cursive;
  font-size: 3.5rem;
  color: white;
  margin-bottom: 20px;
  line-height: 1.2;
  animation: slideInLeft 1s ease-out;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 15px;
  animation: slideInLeft 1s ease-out 0.2s both;
}

.hero-description {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 30px;
  animation: slideInLeft 1s ease-out 0.4s both;
}

.hero-buttons {
  display: flex;
  gap: 20px;
  margin-bottom: 50px;
  animation: slideInLeft 1s ease-out 0.6s both;
}

.hero-stats {
  display: flex;
  gap: 40px;
  animation: slideInLeft 1s ease-out 0.8s both;
}

.stat {
  text-align: center;
  color: white;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
}

.hero-image {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
  position: relative;
}

.ice-cream-stack {
  position: relative;
  animation: slideInRight 1s ease-out;
}

.ice-cream-scoop {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  position: relative;
  margin-bottom: -20px;
  box-shadow: var(--shadow);
  animation: bounce 2s ease-in-out infinite;
}

.ice-cream-scoop:nth-child(1) { animation-delay: 0s; }
.ice-cream-scoop:nth-child(2) { animation-delay: 0.2s; }
.ice-cream-scoop:nth-child(3) { animation-delay: 0.4s; }

.strawberry {
  background: linear-gradient(135deg, #ff6b6b, #fd79a8);
}

.vanilla {
  background: linear-gradient(135deg, #ffeaa7, #fdcb6e);
}

.chocolate {
  background: linear-gradient(135deg, #6c5ce7, #a29bfe);
}

.ice-cream-cone {
  width: 0;
  height: 0;
  border-left: 60px solid transparent;
  border-right: 60px solid transparent;
  border-top: 100px solid #e17055;
  position: relative;
  margin: 0 auto;
  background-image: repeating-linear-gradient(
    45deg,
    #d63031,
    #d63031 5px,
    #e17055 5px,
    #e17055 10px
  );
  clip-path: polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 120px 20px 50px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .hero-stats {
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2rem;
  }
}
</style>