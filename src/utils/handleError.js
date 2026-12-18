
const handleError = (res, error) => {
  // Errores HTTP generados por los servicios
  if (error.statusCode) {
    return res.status(error.statusCode).json({
      error: error.message,
    });
  }

  // Errores de validación de Mongoose
  if (error.name === "ValidationError") {
    return res.status(400).json({
      error: "Datos inválidos",
      errors: Object.values(error.errors).map(
        (validationError) => validationError.message,
      ),
    });
  }

  // Error de índice único duplicado en MongoDB
  if (error.code === 11000) {
    return res.status(409).json({
      error: "Esta reserva ya tiene una reseña",
    });
  }

  console.error(error);

  return res.status(500).json({
    error: "Error interno del servidor",
  });
};

module.exports = handleError;
