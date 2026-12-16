import prismaClient from '../../prisma/index.js'

interface UpdateRequest {
  user_id: string
  name: string
  endereco: string
}

class UpdateUserService {
  async execute({ user_id, name, endereco }: UpdateRequest) {
    try {
      const userAlreadyExists = await prismaClient.user.findFirst({
        where: {
          id: user_id
        }
      })

      if (!userAlreadyExists) {
        throw new Error('Usuario nao existe')
      }

      const userUpadate = await prismaClient.user.update({
        where: {
          id: user_id
        },
        data: {
          name,
          endereco
        },
        select: {
          name: true,
          email: true,
          endereco: true
        }
      })

      return userUpadate
    } catch (err) {
      console.log(err)
      throw new Error('Erro ao atualizar os dados do usuario')
    }

    return { ok: true }
  }
}

export { UpdateUserService }
