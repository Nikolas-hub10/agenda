import fp from 'fastify-plugin';

async function authPlugin(fastify, options) {
  // Decorator para função de autenticação
  fastify.decorate('authenticate', async function(request, reply) {
    try {
      // O @fastify/jwt já procura o Header Authorization: Bearer automaticamente
      await request.jwtVerify();  
      
      // O ID e dados do usuário ficam disponíveis em request.user
      request.usuarioId = request.user.id; 
    } catch (err) {
      if (err.code === 'FST_JWT_NO_AUTHORIZATION_IN_HEADER') {
        throw fastify.httpErrors.unauthorized('Token não fornecido');
      }
      throw fastify.httpErrors.unauthorized('Token inválido ou expirado');
    }
  });
}

export default fp(authPlugin);