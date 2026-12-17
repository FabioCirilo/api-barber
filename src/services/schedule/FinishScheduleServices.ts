import prismaClient from '../../prisma/index.js'

interface FinishScheduleRequest {
  schedule_id: string
  user_id: string
}

class FinishScheduleServices {
  async execute({ schedule_id, user_id }: FinishScheduleRequest) {
    if (!schedule_id || !user_id) {
      throw new Error('Erro ao deletar')
    }

    try {
      // * Verificar se os schedule_id pertence ao usuario logado
      const belongsToUser = await prismaClient.service.findFirst({
        where: {
          id: schedule_id,
          userId: user_id
        }
      })

      if (!belongsToUser) {
        throw new Error('Nao autorizado')
      }

      await prismaClient.service.delete({
        where: {
          id: schedule_id
        }
      })

      return { message: 'Finalizado com sucesso' }

      return belongsToUser
    } catch (error) {
      console.log(error)
      return
    }
  }
}

export { FinishScheduleServices }
