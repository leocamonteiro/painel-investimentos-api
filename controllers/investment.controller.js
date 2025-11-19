import fs from 'fs';
export const getInvestimentos = (req, res) => {
  const { clienteId } = req.params;
  const db = JSON.parse(fs.readFileSync('db.json'));
  const investimentos = db.investimentos.filter(i => i.clienteId === Number(clienteId));
  res.json(investimentos);
};
