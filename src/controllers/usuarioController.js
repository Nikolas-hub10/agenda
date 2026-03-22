import conexao from '../config/database.js';
import bcrypt from 'bcryptjs';

class UsuarioController {

    listar(req, res) {
        const sql = "SELECT idusuario, nomeusuario, emailusuario, data_criacao, data_atualizacao FROM usuario";

        conexao.query(sql, (erro, resultado) => {
            if (erro) return res.status(500).json({ erro: 'erro ao buscar usuários'});
            res.json(resultado);
        });
    }

    async criar(req, res) {
        console.log("BODY RECEBIDO:", req.body);
        const { nomeusuario, emailusuario, usuariosenha } = req.body;

        if (!nomeusuario || !emailusuario || !usuariosenha){
            return res.status(400).json({ erro: 'todos os campos são obrigatórios'})
        }

        try{
            const salt = await bcrypt.genSalt(12);
            const senhaHash = await bcrypt.hash(usuariosenha, salt);

            const sql = `
            INSERT INTO usuario (nomeusuario, emailusuario, usuariosenha)
            VALUES (?, ?, ?)
        `;

        conexao.query(sql, [nomeusuario, emailusuario, senhaHash], (erro) => {
    if (erro) {
        console.error("ERRO DO BANCO DE DADOS:", erro); // ADICIONE ESTA LINHA
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ erro: 'E-mail já cadastrado' });
        }
        return res.status(500).json({ erro: 'erro ao criar usuário' });
    }
    res.status(201).json({ mensagem: "Usuário criado com sucesso!" });
});
        }catch(erro){
            res.status(500).json({ erro: 'erro interno do servidor'})
        }

        

        
                 
    
    }
}

export default new UsuarioController();