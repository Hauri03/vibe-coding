<template>
  <div class="modal" @click="handleBackdropClick">
    <div class="modal-content" @click.stop>
      <span class="close" @click="$emit('close')">&times;</span>
      <h3>Order Your Ice Cream</h3>
      <div class="order-details">
        <div class="flavor-display">
          <div class="flavor-emoji">{{ flavor.emoji }}</div>
          <h4>{{ flavor.name }}</h4>
          <p>{{ flavor.description }}</p>
          <p class="flavor-price">${{ flavor.price }} per scoop</p>
        </div>
      </div>
      <div class="order-form">
        <input 
          type="text" 
          v-model="form.name"
          placeholder="Your Name" 
          required
        >
        <input 
          type="email" 
          v-model="form.email"
          placeholder="Your Email" 
          required
        >
        <input 
          type="tel" 
          v-model="form.phone"
          placeholder="Your Phone" 
          required
        >
        <select v-model="form.quantity">
          <option value="1">1 Scoop</option>
          <option value="2">2 Scoops</option>
          <option value="3">3 Scoops</option>
          <option value="4">4 Scoops</option>
          <option value="5">5 Scoops</option>
        </select>
        <div class="order-total">
          <strong>Total: ${{ calculateTotal() }}</strong>
        </div>
        <button 
          class="btn btn-primary" 
          @click="submitOrder"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? 'Processing...' : 'Place Order' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  flavor: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close', 'order-placed'])

const showNotification = inject('showNotification')

const form = ref({
  name: '',
  email: '',
  phone: '',
  quantity: 1
})

const isSubmitting = ref(false)

const calculateTotal = () => {
  return props.flavor.price * form.value.quantity
}

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const submitOrder = async () => {
  if (!form.value.name || !form.value.email || !form.value.phone) {
    if (showNotification) {
      showNotification('Please fill in all required fields!', 'error')
    }
    return
  }
  
  if (!isValidEmail(form.value.email)) {
    if (showNotification) {
      showNotification('Please enter a valid email address!', 'error')
    }
    return
  }
  
  isSubmitting.value = true
  
  // Simulate order processing
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  isSubmitting.value = false
  
  const orderData = {
    flavor: props.flavor,
    customer: { ...form.value },
    total: calculateTotal(),
    quantity: form.value.quantity
  }
  
  if (showNotification) {
    showNotification(
      `Thank you ${form.value.name}! Your order for ${form.value.quantity} ${props.flavor.name} scoop(s) has been received. Total: $${calculateTotal()}. We'll contact you soon!`,
      'success'
    )
  }
  
  emit('order-placed', orderData)
  
  // Reset form
  form.value = {
    name: '',
    email: '',
    phone: '',
    quantity: 1
  }
}

const handleBackdropClick = () => {
  emit('close')
}

const handleEscape = (event) => {
  if (event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape)
})
</script>

<style scoped>
.modal {
  display: block;
  position: fixed;
  z-index: 2000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
}

.modal-content {
  background-color: white;
  margin: 5% auto;
  padding: 40px;
  border-radius: 20px;
  width: 90%;
  max-width: 500px;
  position: relative;
  animation: modalSlide 0.3s ease-out;
}

.close {
  position: absolute;
  right: 20px;
  top: 20px;
  font-size: 2rem;
  cursor: pointer;
  color: var(--text-light);
  transition: color 0.3s ease;
}

.close:hover {
  color: var(--primary-color);
}

.modal h3 {
  margin-bottom: 20px;
  color: var(--text-dark);
  text-align: center;
}

.order-details {
  margin-bottom: 30px;
}

.flavor-display {
  text-align: center;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 15px;
}

.flavor-emoji {
  font-size: 3rem;
  margin-bottom: 10px;
}

.flavor-display h4 {
  margin-bottom: 10px;
  color: var(--text-dark);
}

.flavor-display p {
  color: var(--text-light);
  margin-bottom: 10px;
}

.flavor-price {
  font-size: 1.5rem;
  color: var(--primary-color);
  font-weight: bold;
}

.order-form {
  display: grid;
  gap: 15px;
}

.order-form input,
.order-form select {
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.order-form input:focus,
.order-form select:focus {
  outline: none;
  border-color: var(--primary-color);
}

.order-total {
  text-align: center;
  font-size: 1.2rem;
  color: var(--text-dark);
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.order-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Responsive Design */
@media (max-width: 480px) {
  .modal-content {
    margin: 10% auto;
    padding: 20px;
  }
}
</style>