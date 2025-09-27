<template>
  <section id="flavors" class="flavors">
    <div class="container">
      <h2 class="section-title">Our Delicious Flavors</h2>
      <div class="flavors-grid">
        <div 
          v-for="flavor in flavors" 
          :key="flavor.id" 
          class="flavor-card"
          @mouseenter="handleCardHover(flavor.id, true)"
          @mouseleave="handleCardHover(flavor.id, false)"
        >
          <div class="flavor-icon" :id="`flavor-icon-${flavor.id}`">{{ flavor.emoji }}</div>
          <h3>{{ flavor.name }}</h3>
          <p>{{ flavor.description }}</p>
          <span class="price">${{ flavor.price }}</span>
          <button class="btn btn-order" @click="orderFlavor(flavor)">Order Now</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, inject } from 'vue'

const openOrderModal = inject('openOrderModal')

const flavors = ref([
  {
    id: 'strawberry',
    name: 'Strawberry Bliss',
    description: 'Fresh strawberries and cream',
    price: 5,
    emoji: '🍓'
  },
  {
    id: 'chocolate',
    name: 'Chocolate Dream',
    description: 'Rich Belgian chocolate',
    price: 5,
    emoji: '🍫'
  },
  {
    id: 'vanilla',
    name: 'Vanilla Classic',
    description: 'Pure Madagascar vanilla',
    price: 5,
    emoji: '🍦'
  },
  {
    id: 'mango',
    name: 'Mango Twist',
    description: 'Tropical mango sensation',
    price: 5,
    emoji: '🥭'
  },
  {
    id: 'mint',
    name: 'Mint Chip',
    description: 'Cool mint with chocolate chips',
    price: 5,
    emoji: '🍃'
  },
  {
    id: 'cherry',
    name: 'Cherry Delight',
    description: 'Sweet cherries and cream',
    price: 5,
    emoji: '🍒'
  }
])

const orderFlavor = (flavor) => {
  if (openOrderModal) {
    openOrderModal(flavor)
  }
}

const handleCardHover = (flavorId, isHover) => {
  const icon = document.getElementById(`flavor-icon-${flavorId}`)
  if (icon) {
    if (isHover) {
      icon.style.transform = 'scale(1.2) rotate(10deg)'
    } else {
      icon.style.transform = 'scale(1) rotate(0deg)'
    }
  }
}
</script>

<style scoped>
.flavors {
  padding: 100px 0;
  background: white;
}

.flavors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.flavor-card {
  background: white;
  border-radius: 20px;
  padding: 30px;
  text-align: center;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  border: 3px solid transparent;
}

.flavor-card:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-hover);
  border-color: var(--primary-color);
}

.flavor-icon {
  font-size: 4rem;
  margin-bottom: 20px;
  animation: rotate 3s linear infinite;
  transition: transform 0.3s ease;
}

.flavor-card h3 {
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: var(--text-dark);
}

.flavor-card p {
  color: var(--text-light);
  margin-bottom: 20px;
}

.price {
  display: block;
  font-size: 2rem;
  font-weight: bold;
  color: var(--primary-color);
  margin-bottom: 20px;
}

.btn-order {
  background: var(--gradient-secondary);
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-order:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

/* Responsive Design */
@media (max-width: 768px) {
  .flavors-grid {
    grid-template-columns: 1fr;
  }
}
</style>