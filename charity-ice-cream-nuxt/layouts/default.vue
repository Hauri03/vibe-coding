<template>
  <div>
    <!-- Header Section -->
    <header class="header">
      <nav class="navbar">
        <div class="nav-container">
          <div class="logo">
            <i class="fas fa-ice-cream"></i>
            <span>Sweet Scoops</span>
          </div>
          <ul class="nav-menu" :class="{ active: isMobileMenuOpen }">
            <li><a href="#home" @click="scrollToSection('home')">Home</a></li>
            <li><a href="#about" @click="scrollToSection('about')">About</a></li>
            <li><a href="#flavors" @click="scrollToSection('flavors')">Flavors</a></li>
            <li><a href="#donate" @click="scrollToSection('donate')">Donate</a></li>
            <li><a href="#contact" @click="scrollToSection('contact')">Contact</a></li>
          </ul>
          <div class="hamburger" :class="{ active: isMobileMenuOpen }" @click="toggleMobileMenu">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-logo">
            <i class="fas fa-ice-cream"></i>
            <span>Sweet Scoops for a Cause</span>
          </div>
          <div class="footer-links">
            <a href="#home" @click="scrollToSection('home')">Home</a>
            <a href="#about" @click="scrollToSection('about')">About</a>
            <a href="#flavors" @click="scrollToSection('flavors')">Flavors</a>
            <a href="#donate" @click="scrollToSection('donate')">Donate</a>
            <a href="#contact" @click="scrollToSection('contact')">Contact</a>
          </div>
          <div class="footer-social">
            <a href="#"><i class="fab fa-facebook"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Sweet Scoops for a Cause. Made with ❤️ for our community.</p>
        </div>
      </div>
    </footer>

    <!-- Notification System -->
    <Notification 
      v-if="notification.show"
      :message="notification.message"
      :type="notification.type"
      @close="hideNotification"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, provide } from 'vue'

const isMobileMenuOpen = ref(false)
const notification = ref({
  show: false,
  message: '',
  type: 'success'
})

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const scrollToSection = (sectionId) => {
  isMobileMenuOpen.value = false
  const section = document.getElementById(sectionId)
  if (section) {
    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

const showNotification = (message, type = 'success') => {
  notification.value = {
    show: true,
    message,
    type
  }
  
  setTimeout(() => {
    hideNotification()
  }, 5000)
}

const hideNotification = () => {
  notification.value.show = false
}

const handleScroll = () => {
  const header = document.querySelector('.header')
  if (window.scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.98)'
    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)'
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.95)'
    header.style.boxShadow = 'none'
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  
  // Provide notification function globally
  provide('showNotification', showNotification)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Provide scroll function for child components
provide('scrollToSection', scrollToSection)
</script>

<style scoped>
/* Header and Navigation */
.header {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  transition: all 0.3s ease;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.logo {
  display: flex;
  align-items: center;
  font-family: 'Fredoka One', cursive;
  font-size: 1.5rem;
  color: var(--primary-color);
  gap: 10px;
}

.logo i {
  font-size: 2rem;
  animation: float 3s ease-in-out infinite;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 30px;
}

.nav-menu a {
  text-decoration: none;
  color: var(--text-dark);
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;
}

.nav-menu a:hover {
  color: var(--primary-color);
}

.nav-menu a::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gradient-primary);
  transition: width 0.3s ease;
}

.nav-menu a:hover::after {
  width: 100%;
}

.hamburger {
  display: none;
  flex-direction: column;
  cursor: pointer;
}

.hamburger span {
  width: 25px;
  height: 3px;
  background: var(--text-dark);
  margin: 3px 0;
  transition: 0.3s;
}

/* Footer */
.footer {
  background: var(--text-dark);
  color: white;
  padding: 50px 0 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 30px;
  align-items: center;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Fredoka One', cursive;
  font-size: 1.2rem;
}

.footer-logo i {
  font-size: 1.5rem;
  color: var(--primary-color);
}

.footer-links {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.footer-links a {
  color: white;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: var(--primary-color);
}

.footer-social {
  display: flex;
  gap: 15px;
  justify-content: flex-end;
}

.footer-social a {
  color: white;
  font-size: 1.5rem;
  transition: color 0.3s ease;
}

.footer-social a:hover {
  color: var(--primary-color);
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .hamburger {
    display: flex;
  }
  
  .nav-menu {
    position: fixed;
    left: -100%;
    top: 70px;
    flex-direction: column;
    background-color: white;
    width: 100%;
    text-align: center;
    transition: 0.3s;
    box-shadow: var(--shadow);
    padding: 20px 0;
  }
  
  .nav-menu.active {
    left: 0;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 20px;
  }
  
  .footer-links {
    justify-content: center;
  }
  
  .footer-social {
    justify-content: center;
  }
}
</style>