const express = require('express');
const alunosRoutes = require('./routes/routes');

const app = express();

app.get('/', (req, res) => {
  res.json({ mensagem: 'Api rodando' });
});

app.use('/', alunosRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
