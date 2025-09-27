import { Request, Response } from 'express'
import Product from '../models/Product.model'

export const getProducts = async (req: Request, res: Response) => {
  const products = await Product.findAll({
    order: [['id', 'DESC']],
  })
  res.json({ products })
  
}

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const product = await Product.findOne({ where: { id: id } })

    if (product) return res.json({ product })
    
    res.status(404).json({ error: 'No se encontro el producto' })
  } catch (error) {
    res.json({ error: 'Ha ocurrido un error al recueprar el producto' })
  }
}

export const createProduct = async (req: Request, res: Response) => {
  try {
    const data = req.body // Recuperar la informacion del body

    // Guardarlo en la base de datos
    const product = await Product.create(data) // El id se crea hasta que se almacena
    await product.save() // Hacemos un await para poder retornar el id

    res.status(201).json({ message: 'Se ha agregado el producto correctamente', data: product })
  } catch (error) {
    res
      .status(500)
      .json({ error: 'Ha ocurrido un error al intentar guardar el producto' })
  }
}

export const updateProduct =  async (req: Request, res: Response) => {
  const { id } = req.params
  const product = await Product.findOne({ where: { id: id } })

  if (!product) return res.status(404).json({ error: 'No se encontro el producto' })
  
  const data = req.body
  
  await product.update(data)
  await product.save()

  res.json({ product })
  // try {
  // } catch (error) {
  //   res.json({ error: 'Hubo un error al actualizar el producto'})
  // }
}
export const updateAvailability = async (req: Request, res: Response) => {
  const { id } = req.params
  const product = await Product.findOne({ where: { id: id } })

  if (!product) return res.status(404).json({ error: 'No se encontro el producto' })
  
  product.availability = !product.dataValues.availability // Recuperamos los valores de la base de datos y le asignamos el valor contrario
  await product.save()

  res.json({ product })
  // try {
  // } catch (error) {
  //   res.json({ error: 'Hubo un error al actualizar el producto'})
  // }
}

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params
  const product = await Product.findOne({ where: { id }})

  if (!product) return res.status(404).json({ error: 'No se encontro el producto' })

  await product.destroy()

  res.json({ message: 'Producto eliminado correctamente' })
  // try {
  // } catch (error) {
  //   res.json({ error: 'Hubo un error al eliminar el producto' })
  // }
}