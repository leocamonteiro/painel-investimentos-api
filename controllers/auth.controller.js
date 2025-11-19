import jwt from 'jsonwebtoken';
import fs from 'fs';

export const login = (req, res) => {
  const { email, senha } = req.body;
  const db = JSON.parse(fs.readFileSync('db.json'));
  
  // Busca usuário pelo email e senha
  const usuario = db.usuarios.find(u => u.email === email && u.senha === senha);
  
  if (usuario) {
    // Gera token JWT
    const token = jwt.sign({ email }, 'segredo', { expiresIn: '1h' });
    
    // Retorna token, id e nome do usuário
    return res.json({
      token,
      clienteId: usuario.id,
      nome: usuario.nome
    });
  }
  
  return res.status(401).json({ mensagem: 'Credenciais inválidas' });
};