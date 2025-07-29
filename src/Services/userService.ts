import { PrismaClient } from '../../generated/prisma'
const prisma = new PrismaClient()

export const registerUser = async (email: string, senha: string) => {
  const existing = await prisma.usuario.findUnique({ where: { email } });
  if (existing) {
    throw new Error('CPF já cadastrado');
  }
  return await prisma.usuario.create({ data: { email, senha, tipo: 'FISICA' } });
}

export const loginUser = async (email: string, senha: string) => {
  const user = await prisma.usuario.findUnique({ where: { email } });
  if (!user || user.senha !== senha) {
    throw new Error('CPF ou senha inválidos');
  }
  return user;
}