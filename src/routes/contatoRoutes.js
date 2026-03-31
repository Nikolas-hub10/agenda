import { criar, listar, atualizar, deletar } from '../controllers/contatoController.js';

async function contatoRoutes(fastify, options) {
  
  fastify.addHook('preHandler', fastify.authenticate);

  
  fastify.post('/', {
    schema: schemas.criarContato  
  }, criar);

  
  fastify.get('/', listar);

  
  fastify.put('/:id', {
    schema: {
      ...schemas.paramId,
      body: schemas.contato
    }
  }, atualizar);

  
  fastify.delete('/:id', {
    schema: schemas.paramId
  }, deletar);
}


const schemas = {
  contato: {
    type: 'object',
    properties: {
      nome: { type: 'string', minLength: 1, maxLength: 100 },
      telefone: { type: 'string', minLength: 8, maxLength: 20 },
      email: { type: 'string', format: 'email', maxLength: 150 }
    }
  },

  criarContato: {
    body: {
      type: 'object',
      required: ['nome', 'telefone'],
      properties: {
        nome: { type: 'string', minLength: 1, maxLength: 100 },
        telefone: { type: 'string', minLength: 8, maxLength: 20 },
        email: { type: 'string', format: 'email', maxLength: 150 }
      }
    }
  },

  paramId: {
    params: {
      type: 'object',
      required: ['id'],
      properties: {
        id: { type: 'string', pattern: '^[0-9]+$' }
      }
    }
  }
};



export default contatoRoutes;
