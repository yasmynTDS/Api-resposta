const alunos = require('../data/data.json');

module.exports.listarAlunos = async (req, res) => {
  try {
    res.json(alunos);
  } catch {
    console.error('Erro ao listar alunos');
    res.status(500).json({ erro: 'Erro ao listar alunos' });
  }
};
