import { connectDB } from '../server'
import db from '../config/db'

// Crear mock
jest.mock('../config/db') // Recibe la ubicacion de la instancia de sequelize

describe('connectDB', () => {
  it('should handle a database conection error', async () => {
    // los espias .spyOn() siempre esperan a que se ejecute
    jest
      .spyOn(db, 'authenticate') // Le pasamos la db y el método del cual queremos observar su comportamiento
      .mockRejectedValueOnce( // Niega la promesa para forzar la excepcion
        new Error('Hubo un error al conectar la base de datos') // Creamos un error
      ) 

      const consoleSpy = jest.spyOn(console, 'log') // Revisa el console.log
      await connectDB()

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('hubo un error al conectar la base de datos') // Revisamos el mensaje de la consola1
      )
  })
})
