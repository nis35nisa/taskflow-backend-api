function logger(req, res, next) {
  const startedAt = Date.now();
  res.on('finish', () => {
    const entry = `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - startedAt}ms`;
    console.log(entry);
  });
  next();
}

module.exports = logger;
