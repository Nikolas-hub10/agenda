import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export default function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader){
      return res.status(401).json({ erro: 'Token não fornecido'});
  }

  const parts = authHeader.split(' ');

  if(parts.length !== 2 || parts[0] !== 'Bearer'){
      return res.status(401).json({ erro: 'erro de formatação do token'})
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuarioId = decoded.id;
    next();
  } catch (err) {
    if( err.name === 'TokenError'){
      return res.status(401).json({ erro: 'Token inválido' })
    }
    
  }
}