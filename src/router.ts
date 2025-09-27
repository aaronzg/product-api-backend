import { Router } from 'express'
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateAvailability,
  updateProduct,
} from './handlers/product'
import { body, param } from 'express-validator'
import { handleInputErrors } from './middleware'

const router = Router()

/**
 * @swagger
 * components:
 *  schemas:
 *    Product:
 *      type: object
 *      properties:
 *        id:
 *          type: integer
 *          description: The Product ID
 *          example: 1
 *        name: 
 *          type: string
 *          description: The product name
 *          example: Monitor curvo 
 *        price: 
 *          type: number
 *          description: The product price
 *          example: 300
 *        availability: 
 *          type: boolean
 *          description: The product availability
 *          example: true
 *        
 */

/**
 * @swagger
 * /api/products:
 *  get:
 *    summary: Get a list of products
 *    tags:
 *      - Products
 *    description: Return a list of all products
 *    responses: 
 *      200: 
 *        descripition: Succesful response
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items: 
 *                $ref: '#/components/schemas/Product'
 */
router.get('/', getProducts)


/**
 * @swagger
 * /api/products/:id:
 *  get:
 *    summary: Get a product by ID
 *    tags:
 *      - Products
 *    description: Find a product based on its unique ID
 *    parameters:
 *    - in: path
 *      name: id
 *      description: The ID of the product to retrieve
 *      required: true
 *      schema:
 *        type: integer
 *    responses: 
 *      200:
 *        description: Succesful response
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#components/schemas/Product'
 *      404:
 *        description: Product not found
 *      400:
 *        description: Bad request - Invalid ID
 */
router.use(
  '/:id',
  param('id').isInt().withMessage('ID no valido'),
  handleInputErrors
)


router.get('/:id', getProductById)

/**
 * @swagger
 * /api/products:
 *  post:
 *    summary: Creates a new Product
 *    tags: 
 *      - Products
 *    description: Returns a new record in the database
 *    requestBody:
 *      required: true
 *      content: 
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              name:
 *                type: string
 *                example: "Monitor Curvo"
 *              price:
 *                type: number
 *                example: 399
 *    responses:
 *      201:
 *        description: Created - Product created succesfully
 *        content: 
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Product'
 *      400:
 *        description: Bad Request - Invalid input data
 */

router.post(
  '/',
  // Validacion dentro del Router
  body('name')
    .notEmpty() // Revisa que no este vacio
    .withMessage('El nombre del Producto no puede estar vacio'), // Mensaje en caso de que no se cumpla

  body('price')
    .notEmpty() // Revisa que no este vacio
    .withMessage('El precio del Producto no puede estar vacio') // Mensaje en caso de que este vacio
    .isNumeric() // Revisa que sea un numero
    .withMessage('El precio del Producto debe ser un numero') // Mensaje en caso de que no sea un valor numerico
    .custom((val) => val > 0) // Creamos nuestra propia validacion
    .withMessage('El precio no puede ser menor a cero'), // Mensaje para la validacion personalizada

  handleInputErrors, // Agregamos el middlware

  createProduct
)

/**
 * @swagger
 * /api/products/:id:
 *  put:
 *    summary: Updates a product with user input
 *    tags:
 *      - Products
 *    description: Returns the updated product
 *    parameters:
 *    - in: path
 *      name: id
 *      description: The ID of the product to retrieve
 *      required: true
 *      schema:
 *        type: integer
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              name:
 *                type: string
 *                example: 'Monitor Curvo'
 *              price:
 *                type: number
 *                example: 399
 *              availability:
 *                type: boolean
 *                example: true
 *    responses:
 *      200:
 *        description: Succesful response
 *        content: 
 *          application/json:
 *            schema:
 *                $ref: '#/components/schemas/Product'
 *      400:
 *        description: Bad Request - Invalid ID or invalid input data
 *      404:
 *        description: Product not found
 */


router.put(
  '/:id',
  body('name')
    .notEmpty() // Revisa que no este vacio
    .withMessage('El nombre del Producto no puede estar vacio'), // Mensaje en caso de que no se cumpla

  body('price')
    .notEmpty() // Revisa que no este vacio
    .withMessage('El precio del Producto no puede estar vacio') // Mensaje en caso de que este vacio
    .isNumeric() // Revisa que sea un numero
    .withMessage('El precio del Producto debe ser un numero') // Mensaje en caso de que no sea un valor numerico
    .custom((val) => val > 0) // Creamos nuestra propia validacion
    .withMessage('El precio no puede ser menor a cero'),
  handleInputErrors,
  updateProduct
)

/**
 * @swagger
 * /api/products/:id:
 *  patch:
 *    summary: Update product availability
 *    tags:
 *      - Products
 *    description: Returns the updated availability
 *    parameters:
 *    - in: path
 *      name: id
 *      description: The ID of the product to retrieve
 *      required: true
 *      schema:
 *        type: integer
 *    responses:
 *      200:
 *        description: Sucessful response
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/Product'
 *      404:
 *        description: Bad request - Invalid ID
 *      400:
 *        description: Product not found
 */

router.patch('/:id', updateAvailability)

/**
 * @swagger
 * /api/products/:id:
 *  delete:
 *    summary: Deletes a product
 *    tags:
 *      - Products
 *    description: Deletes a product from the database and returns a confirmation message
 *    parameters:
 *    - in: path
 *      name: id
 *      description: The ID of the product to retrieve
 *      required: true
 *      schema:
 *        type: integer
 *    responses:
 *      200:
 *        description: Sucessful response
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                data:
 *                  type: string
 *                  example: 'Monitor Curvo'
 *      404:
 *        description: Bad request - Invalid ID
 *      400:
 *        description: Product not found
 */

router.delete('/:id', deleteProduct)

export default router
