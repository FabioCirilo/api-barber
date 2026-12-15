import prismaClient from '../../prisma/index.js'

interface UserRequest {
  name: string
  email: string
  password: string
}

class CreateUserService {
  async execute({ name, email, password }: UserRequest) {
    if (!email) {
      throw new Error('Email incorrecto')
    }

    const userAlreadyExists = await prismaClient.user.findFirst({
      where: {
        email: email
      }
    })

    if (userAlreadyExists) {
      throw new Error('User already exist')
    }

    const user = await prismaClient.user.create({
      data: {
        name: name,
        email: email,
        password: password
      },
      select: {
        name: true,
        email: true,
        endereco: true
      }
    })

    return user
  }
}

export { CreateUserService }
