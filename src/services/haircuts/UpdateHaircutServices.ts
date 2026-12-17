import prismaClient from '../../prisma/index.js'

interface HaircutRequest {
  name: string
  price: number
  status: boolean | string
  user_id: string
  haircut_id: string
}

class UpdateHaircutServices {
  async execute({
    name,
    price,
    status = true,
    user_id,
    haircut_id
  }: HaircutRequest) {
    // * Buscar a subscricao do usuario logado
    const user = await prismaClient.user.findFirst({
      where: {
        id: user_id
      },
      include: {
        subscriptions: true
      }
    })

    if (user?.subscriptions?.status !== 'active') {
      throw new Error('Nao autorizado')
    }

    const haircut = await prismaClient.haircut.update({
      where: {
        id: haircut_id
      },
      data: {
        name,
        price,
        status: status === true ? true : false
      }
    })

    return haircut
  }
}

export { UpdateHaircutServices }
