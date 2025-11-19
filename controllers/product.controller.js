import fs from 'fs';

// GET /produtos -> todos os produtos
export const getProdutos = (req, res) => {
  const db = JSON.parse(fs.readFileSync('db.json'));
  res.json(db.produtos);
};

// GET /produtos-recomendados/:perfil -> produtos filtrados
export const getProdutosPorPerfil = (req, res) => {
  const { perfil } = req.params; // Conservador, Moderado, Arrojado
  const db = JSON.parse(fs.readFileSync('db.json'));

  // Exemplo de lógica simples para recomendação
  let produtosFiltrados = [];

  if (perfil.toLowerCase() === 'conservador') {
    produtosFiltrados = db.produtos.filter(p => p.risco === 'Baixo');
  } else if (perfil.toLowerCase() === 'moderado') {
    produtosFiltrados = db.produtos.filter(p => p.risco === 'Médio');
  } else if (perfil.toLowerCase() === 'agressivo') {
    produtosFiltrados = db.produtos.filter(p => p.risco === 'Alto' || p.risco === 'Muito Alto');
  } else {
    return res.status(400).json({ mensagem: 'Perfil inválido. Use Conservador, Moderado ou Agressivo.' });
  }

  res.json(produtosFiltrados);
};