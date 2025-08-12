export default function handler(req, res) {
  if (req.method === 'POST') {
    const data = req.body;
    console.log('Comando recebido:', data);
    return res.status(200).json({ message: 'Comando recebido com sucesso!', data });
  }
  res.status(405).json({ message: 'Método não permitido' });
}
