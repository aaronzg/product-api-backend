import { Table, Column, Model, DataType, Default } from 'sequelize-typescript'

// Creamos la tabla con el decorador de @Table
@Table({
  tableName: 'products',
}) 

class Product extends Model {
  @Column({
    type: DataType.STRING(100)
  }) declare name: string

  @Default(true)
  @Column({
    type: DataType.BOOLEAN
  }) declare availability: boolean
  
  @Column({
    type: DataType.DECIMAL(6, 2),
    get() {
      const rawValue = this.getDataValue('price')
      return rawValue === null ? null : Number(rawValue)
    }
  }) declare price: number
}

export default Product