import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'

dotenv.config()

const db = new Sequelize(process.env.DATABASE_URL!, {
  models: [__dirname + '/../models/**/*'], // usamos __dirname para la saber el directorio actual
  logging: false // desactivamos los console.log
})

export default db
