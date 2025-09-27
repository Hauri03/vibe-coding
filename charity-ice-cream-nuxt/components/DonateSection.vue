<template>
  <section id="donate" class="donate">
    <div class="container">
      <h2 class="section-title">Support Our Cause</h2>
      <div class="donate-content">
        <div class="donate-text">
          <h3>Every Contribution Matters</h3>
          <p>Can't make it to our event? You can still support our cause with a direct donation. Every dollar helps us make a bigger impact in our community.</p>
        </div>
        <div class="donation-options">
          <button 
            v-for="amount in donationAmounts" 
            :key="amount"
            class="donation-btn" 
            @click="donate(amount)"
            :disabled="isProcessing"
          >
            ${{ amount }}
          </button>
          <div class="custom-donation">
            <input 
              type="number" 
              v-model="customAmount" 
              placeholder="Custom amount" 
              min="1"
            >
            <button 
              class="btn btn-primary" 
              @click="donateCustom"
              :disabled="isProcessing"
            >
              {{ isProcessing ? 'Processing...' : 'Donate' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, inject } from 'vue'

const showNotification = inject('showNotification')

const donationAmounts = ref([10, 25, 50, 100])
const customAmount = ref('')
const isProcessing = ref(false)

const donate = async (amount) => {
  await processDonation(amount)
}

const donateCustom = async () => {
  const amount = parseFloat(customAmount.value)
  
  if (!amount || amount < 1) {
    if (showNotification) {
      showNotification('Please enter a valid donation amount!', 'error')
    }
    return
  }
  
  await processDonation(amount)
  customAmount.value = ''
}

const processDonation = async (amount) => {
  isProcessing.value = true
  
  // Simulate donation processing
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  isProcessing.value = false
  
  if (showNotification) {
    showNotification(
      `Thank you for your generous donation of $${amount}! Your contribution makes a real difference.`,
      'success'
    )
  }
  
  // TODO: Update donation statistics
  console.log(`Donation processed: $${amount}`)
}
</script>

<style scoped>
.donate {
  padding: 100px 0;
  background: var(--gradient-primary);
  color: white;
}

.donate-content {
  text-align: center;
}

.donate-text {
  margin-bottom: 50px;
}

.donate-text h3 {
  font-size: 2rem;
  margin-bottom: 20px;
}

.donate-text p {
  font-size: 1.1rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

.donation-options {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 30px;
}

.donation-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 15px 30px;
  border-radius: 50px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.donation-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-3px);
}

.donation-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.custom-donation {
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
}

.custom-donation input {
  padding: 15px;
  border: none;
  border-radius: 25px;
  width: 200px;
  font-size: 1rem;
  text-align: center;
}

.custom-donation input:focus {
  outline: none;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
}

/* Responsive Design */
@media (max-width: 768px) {
  .donation-options {
    flex-direction: column;
    align-items: center;
  }
  
  .custom-donation {
    flex-direction: column;
  }
  
  .custom-donation input {
    width: 250px;
  }
}
</style>