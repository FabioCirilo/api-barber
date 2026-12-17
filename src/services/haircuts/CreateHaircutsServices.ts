import prismaClient from '../../prisma/index.js'

interface HaircutsRequest {
  name: string
  price: number
  user_id: string
}

// * Verificar se ele e premium

class CreateHaircutsServices {
  async execute({ name, price, user_id }: HaircutsRequest) {
    if (!name || !price) {
      throw new Error('Preencha os campos')
    }

    // * Verificar quantos modelos esse usuario ja tem cadastrado
    const myHaircuts = await prismaClient.haircut.count({
      where: {
        userId: user_id
      }
    })

    const haircuts = await prismaClient.haircut.create({
      data: {
        name,
        price,
        userId: user_id
      },
      select: {
        id: true,
        name: true,
        price: true
      }
    })

    return haircuts
  }
}

export { CreateHaircutsServices }
