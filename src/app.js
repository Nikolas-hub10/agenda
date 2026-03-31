import Fastify from 'fastify';
import jwt from '@fastify/jwt';


async function authPlugin(fastify, options) {
  // Verifica se o decorator já existe antes de tentar adicioná-lo
  if (!fastify.hasDecorator('authenticate')) {
    fastify.decorate('authenticate', async function(request, reply) {
      try {
        await request.jwtVerify();
        request.usuarioId = request.user.id;
      } catch (err) {
        throw fastify.httpErrors.unauthorized('Token inválido ou expirado');
      }
    });
  } 
}

const fastify = Fastify({
  logger: {
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard'
    }
    }
}
});
await fastify.register(jwt, {
  secret: process.env.JWT_SECRET || 'segredo'
});
await fastify.register(authPlugin);
import databasePlugin from './config/database.js';



import usuarioRoutes from './routes/usuarioRoutes.js';
import contatoRoutes from './routes/contatoRoutes.js';




await fastify.register(import('@fastify/sensible')); 
await fastify.register(import('@fastify/cors'), {
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000']
});


await fastify.register(databasePlugin, {
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'agendacontatos'
});

await fastify.register(authPlugin);


await fastify.register(usuarioRoutes, { prefix: '/api' });
await fastify.register(contatoRoutes, { prefix: '/api/contatos' });


fastify.setErrorHandler(async (error, request, reply) => {
  const { statusCode = 500 } = error;
  
  request.log.error(error);

  if (statusCode >= 500) {
    reply.status(500).send({
      error: 'Internal Server Error',
      message: 'Algo deu errado no servidor'
    });
  } else {
    reply.status(statusCode).send({
      error: error.name || 'Error',
      message: error.message
    });
  }
});


fastify.get('/health', async () => ({ status: 'ok', timestamp: new Date() }));

export default fastify;
