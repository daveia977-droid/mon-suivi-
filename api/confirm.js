export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const clean = {
    id: String(b.id || '').slice(0, 80),
    date: String(b.date || '').slice(0, 10),
    steps: Number(b.steps) || 0,
    kcal: Number(b.kcal) || 0,
    protein: Number(b.protein) || 0,
    already: !!b.already,
    at: String(b.at || '').slice(0, 40),
  };
  console.log('OWEN_PROOF_CONFIRMED ' + JSON.stringify(clean));
  return res.status(200).json({ ok: true });
}
