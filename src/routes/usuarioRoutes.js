import UsuarioController from '../controllers/usuarioController.js';

// Schemas de validação
const schemas = {
  criarUsuario: {
    body: {
      type: 'object',
      required: ['nomeusuario', 'emailusuario', 'usuariosenha'],
      properties: {
        nomeusuario: { 
          type: 'string', 
          minLength: 2, 
          maxLength: 100 
        },
        emailusuario: { 
          type: 'string', 
          format: 'email',
          maxLength: 150 
        },
        usuariosenha: { 
          type: 'string', 
          minLength: 6,
          maxLength: 100 
        }
      }
    },
    response: {
      201: {
        type: 'object',
        properties: {
          mensagem: { type: 'string' },
          id: { type: 'number' }
        }
      }
    }
  },

  listarUsuarios: {
    response: {
      200: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            idusuario: { type: 'number' },
            nomeusuario: { type: 'string' },
            emailusuario: { type: 'string' },
            data_criacao: { type: 'string' },
            data_atualizacao: { type: 'string' }
          }
        }
      }
    }
  }
};

async function usuarioRoutes(fastify, options) {
  
  fastify.get('/usuarios', {
    schema: schemas.listarUsuarios
  }, UsuarioController.listar);

  
  fastify.post('/usuarios', {
    schema: schemas.criarUsuario
  }, UsuarioController.criar);
}

export default usuarioRoutes;
