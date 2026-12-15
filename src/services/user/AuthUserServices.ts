import { compare } from 'bcryptjs'
import prismaClient from '../../prisma/index.js'
import jwt from 'jsonwebtoken'

interface AuthRequest {
  email: string
  password: string
}

class AuthUserServices {
  async execute({ email, password }: AuthRequest) {
    // * Verificar se o email existe
    const user = await prismaClient.user.findFirst({
      where: {
        email: email
      },
      include: {
        subscriptions: true
      }
    })

    if (!user) {
      throw new Error('Email ou senha errada')
    }

    // TODO: Verificar se a senha que ele mandou está correcta
    const passwordMatch = await compare(password, user.password)

    if (!passwordMatch) {
      throw new Error('Email ou senha incorrecta ')
    }

    // ! Gerar um token jwt e devolcer os dados do usuario: nome, email e id

    const token = jwt.sign(
      {
        name: user.name,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        subject: user.id,
        expiresIn: '30d'
      }
    )

    return {
      id: user?.id,
      name: user?.name,
      email: user?.email,
      endereco: user?.endereco,
      token: token,
      subscriptions: user.subscriptions
        ? {
            id: user?.subscriptions?.id,
            status: user?.subscriptions?.status
          }
        : null
    }

    //
  }
}

export { AuthUserServices }
