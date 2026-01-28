import { defineStore } from 'pinia'

export type Review = {
  id: number
  rating: number
  text: string
}

export type Shop = {
  id: number
  name: string
  reviews: Review[]
}

const STORAGE_KEY = 'ratenest_stores_v1'

function saveToLS(stores: Shop[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stores))
}

function loadFromLS(): Shop[] | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Shop[]) : null
  } catch {
    return null
  }
}

const seed: Shop[] = [
  {
    id: 1,
    name: 'Alza.sk',
    reviews: [
      { id: 101, rating: 5, text: 'Rýchle doručenie.' },
      { id: 102, rating: 4, text: 'OK ceny.' }
    ]
  },
  {
    id: 2,
    name: 'Mall.sk',
    reviews: [
      { id: 201, rating: 4, text: 'Dobrá komunikácia.' },
      { id: 202, rating: 1, text: 'Zlá komunikácia.' }
    ]
  },
  {
    id: 3,
    name: 'Datart.sk',
    reviews: [{ id: 301, rating: 5, text: 'Výborný servis.' }]
  }
]

export const useStores = defineStore('stores', {
  state: () => ({
    stores: (loadFromLS() ?? seed) as Shop[],
    reviewIdCounter: 1000 as number
  }),

  actions: {
    persist() {
      saveToLS(this.stores)
    },

    addStore(name: string) {
      const clean = name.trim()
      if (!clean) return

      this.stores.push({
        id: Date.now(),
        name: clean,
        reviews: []
      })

      this.persist()
    },

    editStore(id: number, newName: string) {
      const shop = this.stores.find(s => s.id === id)
      if (!shop) return

      const clean = newName.trim()
      if (!clean) return

      shop.name = clean
      this.persist()
    },

    deleteStore(id: number) {
      this.stores = this.stores.filter(s => s.id !== id)
      this.persist()
    },

    addReview(shopId: number, rating: number, text: string) {
      const shop = this.stores.find(s => s.id === shopId)
      if (!shop) return

      const clean = text.trim()
      if (!clean) return

      this.reviewIdCounter += 1

      shop.reviews.push({
        id: this.reviewIdCounter,
        rating: Number(rating) || 1,
        text: clean
      })

      this.persist()
    },

    editReview(shopId: number, reviewId: number, rating: number, text: string) {
      const shop = this.stores.find(s => s.id === shopId)
      if (!shop) return

      const r = shop.reviews.find(x => x.id === reviewId)
      if (!r) return

      const clean = text.trim()
      if (!clean) return

      r.rating = Number(rating) || 1
      r.text = clean

      this.persist()
    },

    deleteReview(shopId: number, reviewId: number) {
      const shop = this.stores.find(s => s.id === shopId)
      if (!shop) return

      shop.reviews = shop.reviews.filter(r => r.id !== reviewId)
      this.persist()
    }
  }
})
