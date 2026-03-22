import mysql from 'mysql2';

const pool = mysql.createPool({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: 'root',
    database: 'agendacontatos',
    connectionLimit: 10,    
    queueLimit: 0,          
    waitForConnections: true
});

// Teste rápido para ver se o pool está alcançando o banco
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Erro ao conectar ao banco (Pool):', err.message);
    } else {
        console.log('Conectado ao MySQL via Pool!');
        connection.release(); 
    }
});

export default pool;