// Traduce los errores del servicio y de Mongoose a respuestas HTTP (lo usan todos los controladores)
const handleError = (res, error) => {
  if (error.statusCode) return res.status(error.statusCode).json({ error: error.message });
  // TODO P2.4 · ValidationError de Mongoose → 400 con { error: "Datos inválidos", errors: [mensajes] }
  // TODO P2.4 · Índice único repetido (error.code 11000) → 409 con { error: "Esta reserva ya tiene una reseña" }
  console.error(error);
  return res.status(500).json({ error: "Error interno del servidor" });
};

module.exports = handleError;
