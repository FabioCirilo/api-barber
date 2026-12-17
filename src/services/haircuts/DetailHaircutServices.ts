import prismaClient from '../../prisma/index.js'

interface DetailRequest {
  haircut_id: string
}

class DetailHaircutServices {
  async execute({ haircut_id }: DetailRequest) {
    const detail = await prismaClient.haircut.findFirst({
      where: {
        id: haircut_id
      }
    })

    return detail
  }
}

export { DetailHaircutServices }
