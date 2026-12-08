function notFound(req, res) {
  res.status(404).json({ error: 'Endpoint bulunamadı.' });
}

module.exports = notFound;
