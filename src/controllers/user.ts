import { Request, Response } from "express";
import { PrismaClient } from "../../generated/prisma";

const prisma = new PrismaClient()

export default {
    create: async (req: Request, res: Response) => {
        try {
            const { email, senha, tipo } = req.body;
            if (!email || !senha || !tipo) {
                return res.status(400).json({ erro: "Campos obrigatórios não informados." });
            }
            // Verifica se já existe usuário com o mesmo email
            const existing = await prisma.usuario.findUnique({ where: { email } });
            if (existing) {
                return res.status(409).json({ erro: "Email já cadastrado." });
            }
            const usuario = await prisma.usuario.create({ data: { email, senha, tipo } });
            return res.status(201).json(usuario);
        } catch (error) {
            return res.status(500).json({ erro: "Erro ao cadastrar usuário." });
        }
    },

    read: async (req: Request, res: Response) => {
        const usuarios = await prisma.usuario.findMany({ select: { senha: false, id: true, email: true, tipo: true } })
        return res.status(200).json(usuarios)
    },

    update: async (req: Request, res: Response) => {
        const id = req.params.id
        const usuario = await prisma.usuario.update({ data: req.body, where: { id: +id } })
        return res.status(200).json(usuario)
    },

    delete: async (req: Request, res: Response) => {
        const id = req.params.id
        const usuario = await prisma.usuario.delete({ where: { id: +id } })
        return res.status(200).json(usuario)
    },

    login: async (req: Request, res: Response) => {
        const { email, senha } = req.body
        const usuario = await prisma.usuario.findFirst({ where: { email, senha }, select: { senha: false, id: true, email: true, tipo: true } })
        if(usuario) return res.status(200).json(usuario)
        return res.status(404).send("Usuário não encontrado")
    }

}