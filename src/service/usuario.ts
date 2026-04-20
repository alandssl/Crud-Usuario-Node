import { UsuarioRepository } from "../repository/usuarioRep.js";
import type { UsuarioForm } from "../entities/usuario.ts";

class UserService{
    async execute(user:UsuarioForm){
        const repository = new UsuarioRepository();

        const result = await repository.create(user);


        return result
    }
    
    async pegarPeloCpf(cpf: string){
        const repository = new UsuarioRepository();
        const result = await repository.getByCpf(cpf);
        return result
    }
}

export {UserService}