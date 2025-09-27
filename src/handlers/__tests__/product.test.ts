import server from '../../server'
import request from 'supertest'

describe('POST /api/products', () => {
  it('should display validation errors', async () => {
    const res = await request(server).post('/api/products').send({})
    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toHaveLength(4)

    expect(res.status).not.toBe(404)
    expect(res.body.errors).not.toHaveLength(2)
  })

  it('should validate than the price is a number and greater than 0', async () => {
    const res = await request(server).post('/api/products').send({
      name: 'Monitor - Testing',
      price: 'hola',
    })

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toHaveLength(2)

    expect(res.status).not.toBe(404)
    expect(res.body.errors).not.toHaveLength(4)
  })

  it('should create a new product', async () => {
    const res = await request(server).post('/api/products').send({
      name: 'Mouse - Testing',
      price: 50,
    })

    expect(res.status).toEqual(201) // Verifica que el status code sea exactamente igual a 201
    expect(res.body).toHaveProperty('data') // Verifica que la respuesta tenga la propiedad data en algun lugar de la respuesta

    expect(res.status).not.toBe(404)
    expect(res.status).not.toBe(200)
    expect(res.body).not.toHaveProperty('errors')
  })
})

describe('GET /api/products', () => {
  it('should check if api/products url exists', async () => {
    const res = await request(server).get('/api/products')
    expect(res.status).not.toBe(404)
  })
  it('should get a JSON response with products', async () => {
    const res = await request(server).get('/api/products')
    expect(res.status).toBe(200)
    expect(res.headers['content-type']).toMatch(/json/)
    expect(res.body).toHaveProperty('products')
    expect(res.body.products).toHaveLength(2)

    expect(res.body).not.toHaveProperty('errors')
  })
})

describe('GET /api/products/:id', () => {
  it('should return a 404 response for a non-existent product', async () => {
    const productId = 8000
    const response = await request(server).get(`/api/products/${productId}`)
    expect(response.status).toBe(404)
    expect(response.body).toHaveProperty('error')
    expect(response.body.error).toBe('No se encontro el producto')
  })

  it('should validate the id in the url', async () => {
    const response = await request(server).get('/api/products/not-valid-url')
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('errors')
    expect(response.body.errors).toHaveLength(1)
    expect(response.body.errors[0].msg).toBe('ID no valido')
  })

  it('should validate the id in the url', async () => {
    const response = await request(server).get('/api/products/1')
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('product')
  })
})

describe('PUT /api/products/:id', () => {
  it('should validate the id in the url', async () => {
    const response = await request(server)
      .put('/api/products/not-valid-url')
      .send({
        name: 'Monitor Curvo',
        availability: true,
        price: 0,
      })
    expect(response.status).toBe(400)
    expect(response.body.errors).toHaveLength(1)
    expect(response.body).toHaveProperty('errors')
  })

  it('should display validation error message when updating a product', async () => {
    const response = await request(server).put('/api/products/1').send({})
    expect(response.status).toBe(400)
    expect(response.body.errors).toBeTruthy()
    expect(response.body.errors).toHaveLength(4)

    expect(response.status).not.toBe(200)
    expect(response.body).not.toHaveProperty('data')
  })

  it('should validate that the price is greater than cero', async () => {
    const response = await request(server).put('/api/products/1').send({
      name: 'Monitor Curvo',
      availability: true,
      price: 0,
    })
    expect(response.status).toBe(400)
    expect(response.body.errors).toBeTruthy()
    expect(response.body.errors).toHaveLength(1)
    expect(response.body.errors[0].msg).toBe(
      'El precio no puede ser menor a cero'
    )

    expect(response.status).not.toBe(200)
    expect(response.body).not.toHaveProperty('data')
  })

  it('should return a 404 reponse for a non-existent product', async () => {
    const response = await request(server).put('/api/products/8000').send({
      name: 'Monitor Curvo',
      availability: true,
      price: 399,
    })
    expect(response.status).toBe(404)
    expect(response.body.error).toBeTruthy()

    expect(response.status).not.toBe(200)
    expect(response.body).not.toHaveProperty('data')
  })

  it('should update an existing product with valid data', async () => {
    const response = await request(server).put('/api/products/1').send({
      name: 'Monitor Curvo',
      availability: true,
      price: 399,
    })
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('product')

    expect(response.status).not.toBe(400)
    expect(response.status).not.toBe(404)
    expect(response.body).not.toHaveProperty('errors')
  })
})

describe('PATCH /api/products/:id', () => {
  it('should return a 404 response for a non existing product', async () => {
    const response = await request(server).patch('/api/products/2000')
    expect(response.status).toBe(404)
    expect(response.body.error).toBe('No se encontro el producto')
    expect(response.status).not.toBe(200)
    expect(response.body).not.toHaveProperty('data')
  })

  it('should update the availability of an existing product', async () => {
    const response = await request(server).patch('/api/products/1')
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('product')
    expect(response.body.product.availability).toBe(false)
    expect(response.status).not.toBe(404)
    expect(response.status).not.toBe(400)
    expect(response.body).not.toHaveProperty('error')
  })
})

describe('DELETE /api/products/:id', () => {
  it('should check that the ID is valid', async () => {
    const response = await request(server).delete('/api/products/not-valid')

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('errors')
    expect(response.body.errors[0].msg).toBe('ID no valido')
  })

  it('should return a 404 response for a non-existent product', async () => {
    const response = await request(server).delete('/api/products/3000')

    expect(response.status).toBe(404)
    expect(response.body.error).toBe('No se encontro el producto')

    expect(response.status).not.toBe(200)
  })

  it('should delete an existing product', async () => {
    const response = await request(server).delete('/api/products/1')
    expect(response.body.message).toBe('Producto eliminado correctamente')
    expect(response.status).toBe(200)
  })
})
