import fs from 'fs';
export const getPerfil = (req, res) => {
  const { clienteId } = req.params;
  const db = JSON.parse(fs.readFileSync('db.json'));
  const perfil = db.perfis.find(p => p.clienteId === Number(clienteId));
  if (perfil) return res.json(perfil);
  res.status(404).json({ mensagem: 'Perfil não encontrado' });

  
};


export const getTodosPerfis = (req, res) => {
  const db = JSON.parse(fs.readFileSync('db.json'));
  res.json(db.perfis);
}