// Último recurso: lo que ningún controlador atrapó (por ejemplo, JSON mal formado)
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;
  if (statusCode === 500) console.error(err);
  res.status(statusCode).json({ error: statusCode === 500 ? "Error interno del servidor" : err.message });
};

module.exports = errorHandler;
