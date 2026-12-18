// Error con código HTTP: el servicio lo lanza y el controlador lo convierte en respuesta
const httpError = (statusCode, message) => Object.assign(new Error(message), { statusCode });

module.exports = httpError;
