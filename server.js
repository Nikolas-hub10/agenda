import fastify from './src/app.js';

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: HOST });
    console.log(` Servidor Fastify rodando em http://${HOST}:${PORT}`);
    console.log(` Health check: http://${HOST}:${PORT}/health`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = async (signal) => {  
  console.log(`\n Recebido ${signal}, encerrando servidor...`);
  await fastify.close();
  process.exit(0);
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

start();
