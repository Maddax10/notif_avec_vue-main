<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import InstallBtn from '@/components/InstallBtn.vue';
import { useUserStore } from '@/stores/users.js';

const pseudo = ref('');
const router = useRouter();
const userStore = useUserStore();

const savePseudo = () => {
  if (!pseudo.value.trim()) return;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const long = position.coords.longitude;
      console.log(lat, long);

      userStore.addUser({
        pseudo: pseudo.value,
        lat,
        long,
      });

      router.push({ name: 'map' });
    },
    (error) => {
      console.error('Geolocation error:', error);
      alert("We couldn't access your location. Please allow it in your browser.");
    }
  );
};

</script>
<template>
  <div>
    <div>
      <input v-model="pseudo" placeholder="Enter pseudonym" />
      <button @click="savePseudo" class="btn">Trouver moi!</button>
    </div>
    <div class="installation">
      <h2>For easy usage you can install</h2>
      <installBtn />
    </div>
  </div>
</template>

<style scoped>
div {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  padding-top: 20vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  box-sizing: border-box;
}

input {
  width: 300px;
  max-width: 90vw;
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  transition: border-color 0.3s ease;
}

input:focus {
  border-color: #3b82f6;
  outline: none;
  box-shadow: 0 0 4px rgba(59, 130, 246, 0.5);
}

/* Updated button styles */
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
  transition: background-color 0.3s ease, transform 0.2s ease;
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

.installation {
  width: 300px;
  text-align: center;
  margin-top: 2rem;
  padding: 1rem 0;
  background-color: #e0f2fe;
  border-radius: 6px;
}

.installation h2 {
  font-weight: 600;
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: #0369a1;
}

installBtn {
  display: inline-block;
}
</style>
