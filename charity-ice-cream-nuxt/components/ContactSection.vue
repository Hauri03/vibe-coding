<template>
  <section id="contact" class="contact">
    <div class="container">
      <h2 class="section-title">Get In Touch</h2>
      <div class="contact-content">
        <div class="contact-info">
          <div 
            v-for="contact in contactInfo" 
            :key="contact.id" 
            class="contact-item"
          >
            <i :class="contact.icon"></i>
            <div>
              <h4>{{ contact.title }}</h4>
              <p>{{ contact.description }}</p>
            </div>
          </div>
        </div>
        <div class="contact-form">
          <h3>Send Us a Message</h3>
          <form @submit.prevent="submitForm">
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
            <textarea 
              v-model="form.message"
              placeholder="Your Message" 
              rows="5" 
              required
            ></textarea>
            <button 
              type="submit" 
              class="btn btn-primary"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, inject } from 'vue'

const showNotification = inject('showNotification')

const contactInfo = ref([
  {
    id: 1,
    icon: 'fas fa-map-marker-alt',
    title: 'Event Location',
    description: 'Community Center, Main Street'
  },
  {
    id: 2,
    icon: 'fas fa-clock',
    title: 'Event Hours',
    description: 'Saturday 10AM - 6PM'
  },
  {
    id: 3,
    icon: 'fas fa-phone',
    title: 'Phone',
    description: '(555) 123-4567'
  },
  {
    id: 4,
    icon: 'fas fa-envelope',
    title: 'Email',
    description: 'info@sweetscoops.org'
  }
])

const form = ref({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const submitForm = async () => {
  if (!form.value.name || !form.value.email || !form.value.message) {
    if (showNotification) {
      showNotification('Please fill in all fields!', 'error')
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
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  isSubmitting.value = false
  
  if (showNotification) {
    showNotification(
      `Thank you ${form.value.name}! Your message has been sent. We'll get back to you soon!`,
      'success'
    )
  }
  
  // Reset form
  form.value = {
    name: '',
    email: '',
    message: ''
  }
}
</script>

<style scoped>
.contact {
  padding: 100px 0;
  background: #f8f9fa;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
}

.contact-info {
  display: grid;
  gap: 30px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 25px;
  background: white;
  border-radius: 15px;
  box-shadow: var(--shadow);
}

.contact-item i {
  font-size: 2rem;
  color: var(--primary-color);
  width: 40px;
}

.contact-item h4 {
  margin-bottom: 5px;
  color: var(--text-dark);
}

.contact-item p {
  color: var(--text-light);
  margin: 0;
}

.contact-form {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: var(--shadow);
}

.contact-form h3 {
  margin-bottom: 30px;
  color: var(--text-dark);
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 15px;
  margin-bottom: 20px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: var(--primary-color);
}

.contact-form textarea {
  resize: vertical;
  min-height: 120px;
}

.contact-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Responsive Design */
@media (max-width: 768px) {
  .contact-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .contact-form {
    padding: 30px 20px;
  }
}
</style>