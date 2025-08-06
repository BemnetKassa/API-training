export default function errorHandler(err, req, res, next) {
  console.error(err);
  if (err?.code === 'P2002') {
    return res.status(409).json({ error: 'Unique constraint failed', meta: err.meta });
  }
  res.status(500).json({ error: err.message || 'Internal Server Error' });
}
