<!-- src/components/UserMap.vue -->
<script setup>
import { LMap, LTileLayer, LMarker, LPopup } from '@vue-leaflet/vue-leaflet'
import L from 'leaflet'
import { useUserStore } from '@/stores/users'
import 'leaflet/dist/leaflet.css'
import { onMounted } from 'vue'

const userStore = useUserStore()

onMounted(() => {
  userStore.fetchUsers()
})

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
})

// Fix Leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href,
})

//Même méthode que dans HomeView, dans un interval

setInterval(() => {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude
      const long = position.coords.longitude
      console.log(lat, long)

      userStore.addUser({
        pseudo: pseudo.value,
        lat,
        long,
      })

      router.push({ name: 'map' })
    },
    (error) => {
      console.error('Geolocation error:', error)
      alert("We couldn't access your location. Please allow it in your browser.")
    },
  )
}, 5000)
</script>

<template>
  <div class="map-container">
    <LMap
      :zoom="13"
      :center="[50.470465, 4.46867]"
      style="height: 300px; width: 100%; margin-bottom: 1rem"
    >
      <LTileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <LMarker
        v-for="(user, index) in userStore.users"
        :key="user.id"
        :lat-lng="[user.lat, user.long]"
      >
        <LPopup>
          <span>{{ user.pseudo }}</span>
        </LPopup>
      </LMarker>
    </LMap>
  </div>
</template>

<style scoped>
.map-container {
  border: 1px solid #ccc;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 2rem;
}
LMap {
  width: 100px;
}
</style>
