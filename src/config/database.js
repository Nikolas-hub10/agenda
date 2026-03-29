import fp from 'fastify-plugin';
import mysql from 'mysql2/promise'; 

async function databasePlugin(fastify, options) {
  
  const pool = mysql.createPool({
    host: options.host || '127.0.0.1',
    port: options.port || 3306,
    user: options.user || 'root',
    password: options.password || 'root',
    database: options.database || 'agendacontatos',
    connectionLimit: 10,
    queueLimit: 0,
    waitForConnections: true,
    acquireTimeout: 60000,
    timeout: 60000
  });

  // Teste de conexão
  try {
    const connection = await pool.getConnection();
    fastify.log.info('🗄️ Conectado ao MySQL via Pool!');
    connection.release();
  } catch (err) {
    fastify.log.error('❌ Erro ao conectar ao banco (Pool):', err.message);
    throw err;
  }

  // Decorator para disponibilizar o pool em toda aplicação
  fastify.decorate('db', pool);

  // Hook para fechar conexões quando o servidor encerrar
  fastify.addHook('onClose', async (instance) => {
    await instance.db.end();
    instance.log.info('🔌 Conexões do banco de dados fechadas');
  });
}

export default fp(databasePlugin);