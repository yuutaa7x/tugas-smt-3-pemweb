import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

interface Barang {
  id: number
  name: string
  category: string
  quantity: number
}

const inventaris: Barang[] = [
  { id: 1, name: 'Meja', category: 'Mebel/Furnitur', quantity: 5},
  { id: 2, name: 'Kursi', category: 'Mebel/Furnitur', quantity: 5},
  { id: 3, name: 'PC', category: 'Komputer', quantity: 5},
  { id: 4, name: 'Monitor', category: 'Perangkat Keras', quantity: 5},
  { id: 5, name: 'Keyboard', category: 'Perangkat Keras', quantity: 5},
  { id: 6, name: 'Mouse', category: 'Perangkat Keras', quantity: 5},
]

app.get('/api/inventaris/', (c) => {
  return c.json({
    message: 'Berhasil mengambil data-data Inventaris.',
    data: inventaris
  })
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log('test console.log')
})
