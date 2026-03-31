import bcrypt from 'bcryptjs';

class UsuarioController {
  
  async listar(request, reply) {
    const sql = `
      SELECT idusuario, nomeusuario, emailusuario, data_criacao, data_atualizacao 
      FROM usuario
    `;

    try {
      const [rows] = await request.server.db.execute(sql);
      return rows;
    } catch (erro) {
      request.log.error('Erro ao buscar usuários:', erro);
      throw request.server.httpErrors.internalServerError('Erro ao buscar usuários');
    }
  }

  async criar(request, reply) {
    request.log.info("BODY RECEBIDO:", request.body);
    
    const { nomeusuario, emailusuario, usuariosenha } = request.body;

    try { 
      const salt = await bcrypt.genSalt(12);
      const senhaHash = await bcrypt.hash(usuariosenha, salt);

      const sql = `
        INSERT INTO usuario (nomeusuario, emailusuario, usuariosenha)
        VALUES (?, ?, ?)
      `;
      

      const [result] = await request.server.db.execute(sql, [nomeusuario, emailusuario, senhaHash]);
      
      // --- GERAÇÃO DO TOKEN ---
      // O payload contém o ID e o E-mail para identificar o usuário nas próximas requisições
      const token = request.server.jwt.sign({ 
        id: result.insertId, 
        email: emailusuario 
      });

      return reply.status(201).send({ 
        mensagem: "Usuário criado com sucesso!",
        id: result.insertId,
        token: token // Agora o token é enviado na resposta
      });

    } catch (erro) {
      request.log.error("ERRO DO BANCO DE DADOS:", erro);
      
      if (erro.code === 'ER_DUP_ENTRY') {
        throw request.server.httpErrors.conflict('E-mail já cadastrado');
      }
      
      throw request.server.httpErrors.internalServerError('Erro ao criar usuário');
    }
  }
}

export default new UsuarioController();