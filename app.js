import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import profileRoutes from './routes/profile.routes.js';
import investmentRoutes from './routes/investment.routes.js';
import productRoutes from './routes/product.routes.js';
import fs from 'fs';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/autenticacao', authRoutes);
app.use('/perfil-risco', profileRoutes);
app.use('/investimentos', investmentRoutes);
app.use('/produtos', productRoutes)
app.use('/produtos-recomendados', productRoutes);

app.post('/simular-investimento', (req, res) => {
  const { valor, prazoMeses, tipo } = req.body;

  // Lê produtos do db.json
  const db = JSON.parse(fs.readFileSync('db.json', 'utf-8'));
  const produto = db.produtos.find(p => p.tipo.toLowerCase() === tipo.toLowerCase());

  if (!produto) {
    return res.status(404).json({ mensagem: `Produto do tipo ${tipo} não encontrado.` });
  }

  const taxaAnual = produto.rentabilidade;
  const taxaMensal = taxaAnual / 12; // simplificação para juros compostos mensais

  let saldo = valor;
  const simulacao = [];

  for (let mes = 1; mes <= prazoMeses; mes++) {
    saldo *= (1 + taxaMensal); // juros compostos
    simulacao.push({
      mes,
      valor: parseFloat(saldo.toFixed(2)),
      rentabilidadeMes: parseFloat((taxaMensal * 100).toFixed(2)) + '%'
    });
  }

  res.json({
    produto: produto.nome,
    tipo: produto.tipo,
    taxaAnual: taxaAnual,
    prazoMeses,
    valorInicial: valor,
    valorFinal: parseFloat(saldo.toFixed(2)),
    detalhes: `Simulação baseada em ${produto.nome} com taxa de ${(taxaAnual * 100).toFixed(2)}% ao ano.`,
    evolucao: simulacao
  });
});


app.listen(3000, () => console.log('API rodando em http:/localhost:3000/'));
