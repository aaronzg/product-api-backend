import e from 'express'
import router from './router'
import db from './config/db'
import colors from 'colors'
import swaggerUi from 'swagger-ui-express'
import swaggerSpect, { swaggerUIOptions } from './config/swagger'
import cors, { CorsOptions } from 'cors'
import morgan from 'morgan' 

// Conectarnos a nuestra base de datos

export const connectDB = async () => {
  try {
    // Nos autenticamos
    await db.authenticate()
    // Hacemos que se sincronice con nuestra base de datos
    await db.sync()
    console.log(colors.green.bold('conexion exitosa'))
  } catch (e) {
    // console.log(e)
    console.log(
      colors.bgRed.white('hubo un error al conectar la base de datos')
    )
  }
}

connectDB()

const server = e()

// Permitir CORS
const corsOptions : CorsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = [process.env.FRONTEND_URL]
    if (allowedOrigins.includes(origin)) {
      callback(null, true) // Recibe error, y si queremos aceptar la conexion
    } else {
      callback(new Error('Error de CORS'))
    }
  }
}

server.use(cors(corsOptions))

server.use(e.json())
server.use(morgan('dev'))
server.use('/api/products', router)

// Docs
server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpect, swaggerUIOptions))

export default server
