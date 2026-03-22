import Contato from '../models/Contato.js';

export const criar = async (req, res) => {
  try {
    const contato = await Contato.create({ ...req.body, usuario_idusuario: req.usuarioId });
    res.json(contato);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
};

export const listar = async (req, res) => {
  const contatos = await Contato.findAll({ where: { usuario_idusuario: req.usuarioId } });
  res.json(contatos);
};

export const atualizar = async (req, res) => {
  const { id } = req.params;
  await Contato.update(req.body, { where: { idcontato: id, usuario_idusuario: req.usuarioId } });
  res.json({ mensagem: 'Atualizado com sucesso' });
};

export const deletar = async (req, res) => {
  const { id } = req.params;
  await Contato.destroy({ where: { idcontato: id, usuario_idusuario: req.usuarioId } });
  res.json({ mensagem: 'Deletado com sucesso' });
};