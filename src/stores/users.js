import { defineStore } from 'pinia'

const urlApi = 'https://ingrwf12.cepegra-frontend.xyz/cockpit2/api/content'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [],
    pseudo: '',
    currentUserId: null,
    currentUser: null,
    lat: null,
    long: null,
  }),

  actions: {
    async addUser(user) {
      const myData = {
        pseudo: user.pseudo,
        lat: user.lat,
        long: user.long,
      }

      const payload = JSON.stringify({ data: myData })

      try {
        const res = await fetch(`${urlApi}/items/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
        })

        const data = await res.json()
        console.log('Cockpit response:', data)

        if (data._id) {
          const newUser = { id: data._id, ...myData }
          this.users.push(newUser)
          this.currentUser = newUser
          this.currentUserId = newUser.id
          return newUser
        } else {
          throw new Error('Invalid response from server')
        }
      } catch (error) {
        console.error('Failed to add user:', error)
        throw error
      }
    },
    async fetchUsers() {
      try {
        const res = await fetch(`${urlApi}/items/users`)
        const data = await res.json()

        if (Array.isArray(data)) {
          this.users = data.map((entry) => ({
            id: entry._id,
            pseudo: entry.pseudo,
            lat: entry.lat,
            long: entry.long,
          }))
        } else {
          console.warn('Unexpected API response:', data)
        }
      } catch (error) {
        console.error('Failed to fetch users:', error)
      }
    },
  },
})
