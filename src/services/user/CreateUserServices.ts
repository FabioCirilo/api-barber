import { hash } from 'bcryptjs'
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

    // ! Criptografar a password
    const passwordHash = await hash(password, 8)

    // * Criar usuario
    const user = await prismaClient.user.create({
      data: {
        name: name,
        email: email,
        password: passwordHash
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
