<template>
  <section id="about" class="about">
    <div class="container">
      <h2 class="section-title">About Our Mission</h2>
      <div class="about-content">
        <div class="about-text">
          <h3>Making a Sweet Difference</h3>
          <p>Our charity ice cream event brings together the community to support local initiatives while enjoying delicious, handcrafted ice cream. Every purchase directly contributes to our club's charitable projects.</p>
          <div class="features">
            <div class="feature" v-for="feature in features" :key="feature.id">
              <i :class="feature.icon"></i>
              <div>
                <h4>{{ feature.title }}</h4>
                <p>{{ feature.description }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="about-image">
          <div class="about-card">
            <i class="fas fa-users"></i>
            <h3>Join Our Cause</h3>
            <p>Be part of something sweet and meaningful</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const features = ref([
  {
    id: 1,
    icon: 'fas fa-heart',
    title: 'Community Support',
    description: '100% of proceeds go to local charities'
  },
  {
    id: 2,
    icon: 'fas fa-leaf',
    title: 'Eco-Friendly',
    description: 'Sustainable ingredients and packaging'
  },
  {
    id: 3,
    icon: 'fas fa-star',
    title: 'Quality First',
    description: 'Premium, locally-sourced ingredients'
  }
])
</script>

<style scoped>
.about {
  padding: 100px 0;
  background: #f8f9fa;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.about-text h3 {
  font-size: 2rem;
  margin-bottom: 20px;
  color: var(--text-dark);
}

.about-text p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-light);
  margin-bottom: 30px;
}

.features {
  display: grid;
  gap: 20px;
}

.feature {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: white;
  border-radius: 15px;
  box-shadow: var(--shadow);
  transition: transform 0.3s ease;
}

.feature:hover {
  transform: translateY(-5px);
}

.feature i {
  font-size: 2rem;
  color: var(--primary-color);
  width: 40px;
}

.feature h4 {
  margin-bottom: 5px;
  color: var(--text-dark);
}

.feature p {
  color: var(--text-light);
  margin: 0;
}

.about-image {
  display: flex;
  justify-content: center;
}

.about-card {
  background: var(--gradient-primary);
  color: white;
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  box-shadow: var(--shadow);
  transform: rotate(5deg);
  transition: transform 0.3s ease;
}

.about-card:hover {
  transform: rotate(0deg) scale(1.05);
}

.about-card i {
  font-size: 3rem;
  margin-bottom: 20px;
}

.about-card h3 {
  margin-bottom: 15px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>