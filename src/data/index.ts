import { exit } from 'node:process'
import db from '../config/db'
import colors from 'colors'

const clearDB = async () => {
  try {
    await db.sync({ force: true })
    console.log(colors.america('Datos eliminados correctamente')) 
    exit() // Finaliza el programa sin errores (0)
  } catch (error) {
    console.log(error)
    exit(1) // finaliza el programa con error (1)
  }
}

if(process.argv.includes('--clear')) {
  clearDB()
}