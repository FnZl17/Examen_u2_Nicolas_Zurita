const mongoose = require("mongoose");

// Reseña de una reserva: vive en MongoDB, pero apunta a datos de PostgreSQL (ver docs/ERD_poliglota.png)
const reviewSchema = new mongoose.Schema(
  {
    // TODO P1.1 · bookingId: Number, obligatorio ("La reserva es obligatoria") y ÚNICO (una reseña por reserva)
    bookingId: { type: Number },
    // TODO P1.2 · userId: Number obligatorio · travelerName: String obligatorio (copia del nombre desde PostgreSQL)
    userId: { type: Number },
    travelerName: { type: String },
    // TODO P1.3 · tour: referencia DENTRO de MongoDB (ObjectId con ref "Tour"), obligatoria
    tour: { type: String },
    // TODO P1.4 · rating: Number obligatorio ("La calificación es obligatoria"), mínimo 1 ("La calificación mínima es 1"),
    //     máximo 5 ("La calificación máxima es 5") y validación propia: entero ("La calificación debe ser un número entero")
    rating: { type: Number },
    // TODO P1.5 · comment: String de máximo 300 caracteres ("El comentario no puede superar 300 caracteres")
    comment: { type: String },
    // TODO P1.6 · tags: arreglo de String con enum ["guia-experto", "puntual", "paisajes", "seguro", "caro"]
    //     y mensaje "La etiqueta {VALUE} no es válida"
    tags: [String],
  },
  { timestamps: true }, // createdAt y updatedAt automáticos
);

// TODO P1.7 · Índice compuesto para "reseñas de un tour, las más nuevas primero"

module.exports = mongoose.model("Review", reviewSchema);
