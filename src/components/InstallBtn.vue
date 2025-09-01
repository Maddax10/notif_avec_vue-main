<script setup>
import { ref, onMounted } from 'vue'

const installBtn = ref(null)
let deferredPrompt = null

onMounted(() => {
  window.addEventListener('beforeinstallprompt', (e) => {
    //console.log('👍 beforeinstallprompt fired')
    e.preventDefault()
    deferredPrompt = e
    installBtn.value.classList.remove('hidden')
  })

  window.addEventListener('appinstalled', () => {
    console.log('✅ App was installed')
    installBtn.value.classList.add('hidden')
  })
})

async function handleInstallClick() {
  if (!deferredPrompt) return

  installBtn.value.classList.add('hidden')

  try {
    await deferredPrompt.prompt()
    const choiceResult = await deferredPrompt.userChoice
    console.log('User choice:', choiceResult)
  } catch (error) {
    console.warn('Install prompt failed:', error)
  }

  deferredPrompt = null
}
</script>

<template>
  <button ref="installBtn" class="install-btn hidden btn" @click="handleInstallClick">
    Install me
  </button>
</template>

<style>
.hidden {
  display: none;
}

.btn {
  background-color: #3b82f6;
  /* Blue 500 */
  color: white;
  font-weight: 600;
  font-size: 1.1rem;
  padding: 0.7rem 1.8rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    transform 0.2s ease;
  box-shadow: 0 4px 6px rgba(59, 130, 246, 0.4);
  user-select: none;
}

.btn:hover {
  background-color: #2563eb;
  /* Blue 600 */
  transform: translateY(-2px);
  box-shadow: 0 6px 10px rgba(37, 99, 235, 0.5);
}

.btn:active {
  background-color: #1d4ed8;
  /* Blue 700 */
  transform: translateY(0);
  box-shadow: 0 3px 5px rgba(29, 78, 216, 0.6);
}

.btn:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
}
</style>
