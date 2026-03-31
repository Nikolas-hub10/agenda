
export const criar = async (request, reply) => {
  try {
 
    const contato = await Contato.create({ 
      ...request.body, 
      usuario_idusuario: request.usuarioId 
    });
    
    return reply.status(201).send(contato);
  } catch (err) {
    request.log.error('Erro ao criar contato:', err);
    throw request.server.httpErrors.badRequest(err.message);
  }
};

export const listar = async (request, reply) => {
  try {
    const contatos = await Contato.findAll({ 
      where: { usuario_idusuario: request.usuarioId } 
    });
    return contatos; // Status 200 automático
  } catch (err) {
    request.log.error('Erro ao listar contatos:', err);
    throw request.server.httpErrors.internalServerError('Erro ao buscar contatos');
  }
};

export const atualizar = async (request, reply) => {
  try {
    const { id } = request.params;
    
    const [updatedRows] = await Contato.update(request.body, { 
      where: { 
        idcontato: id, 
        usuario_idusuario: request.usuarioId 
      } 
    });

    if (updatedRows === 0) {
      throw request.server.httpErrors.notFound('Contato não encontrado');
    }

    return { mensagem: 'Atualizado com sucesso' };
  } catch (err) {
    request.log.error('Erro ao atualizar contato:', err);
    
    if (err.statusCode) {
      throw err; // Re-throw se já for um HTTP error
    }
    
    throw request.server.httpErrors.internalServerError('Erro ao atualizar contato');
  }
};

export const deletar = async (request, reply) => {
  try {
    const { id } = request.params;
    
    const deletedRows = await Contato.destroy({ 
      where: { 
        idcontato: id, 
        usuario_idusuario: request.usuarioId 
      } 
    });

    if (deletedRows === 0) {  
      throw request.server.httpErrors.notFound('Contato não encontrado');
    }

    return reply.status(204).send(); // No Content
  } catch (err) {
    request.log.error('Erro ao deletar contato:', err);
    
    if (err.statusCode) {
      throw err;
    }
    
    throw request.server.httpErrors.internalServerError('Erro ao deletar contato');
  }
};
