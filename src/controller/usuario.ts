import { Router, type Request, type Response } from "express";
import { UserService } from "../service/usuario.js";

const router = Router();

router.post("/usuario/criar", async (req: Request, res: Response) => {

   try{
            const { nome, idade, cpf, numero, usuario } = req.body;

            const service = new UserService();

            const result = await service.execute({
                nome,
                idade,
                cpf,
                numero,
                usuario
            })

            return res.status(201).json(result);
        } catch (error: any){
            return res.status(400).json({
                error: error.message
            })
}})


router.put("/usuario", (req: Request, res: Response)  => {
    res.status(405).send("aleatória");
})

router.delete("/usuario", (req: Request, res: Response)  => {
    res.status(405).send("aleatória");
})

router.get("/usuario/:cpf", async (req: Request, res: Response) => {
    try {
        const { cpf } = req.params;
        const service = new UserService();
        const result = await service.pegarPeloCpf(cpf as string);
        return res.status(200).json(result);
    } catch (error: any) {
        return res.status(400).json({
            error: error.message
        });
    }
}); 

export {router as UsuarioController}