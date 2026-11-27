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

app.get('/api/inventaris', (c) => {
  return c.json({
    message: 'Berhasil mengambil data-data Inventaris.',
    data: inventaris
  })
})

app.get('/api/inventaris/:id', (c) => {
  const searchByID = Number(c.req.param('id'))
  const foundItem = inventaris.find((item) => item.id === searchByID)

  if(!foundItem) {
    return c.json({
      message: 'Barang gak ketemu!'
    }, 404)
  }

  return c.json({
    message: 'Barang ketemu!',
    data: foundItem
  })

})

app.post('/api/inventaris', async (c) => {
  const body = await c.req.json()
  const newItem: Barang = {
    id: inventaris.length + 1,
    name: body.name,
    category: body.category,
    quantity: Number(body.quantity)
  }
  inventaris.push(newItem)
  return c.json({
    message: 'Barang baru, baru saja di tambahkan!',
    data: newItem
  }, 201)
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log('test console.log')
})
