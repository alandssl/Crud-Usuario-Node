import { db } from "../config/db.js";
import type { UsuarioForm } from "../entities/usuario.ts";


class UsuarioRepository {
    
    async create(data: UsuarioForm){
        const [result] = await db.execute(
            "INSERT INTO usuario (nome, idade, cpf, numero, usuario) VALUES (?, ? , ?, ?, ?)",[data.nome, data.idade, data.cpf, data.numero, data.usuario]
        );
        return result
    }

    async getByCpf(cpf: string){
        const [rows] = await db.execute(
            "SELECT * FROM usuario WHERE cpf = ?", [cpf]
        );
        return rows
    }

}

export {UsuarioRepository}