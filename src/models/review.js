const mongoose = require("mongoose");

// Reseña de una reserva: vive en MongoDB, pero apunta a datos de PostgreSQL (ver docs/ERD_poliglota.png)
const reviewSchema = new mongoose.Schema(
  {
    // TODO P1.1 · bookingId: Number, obligatorio ("La reserva es obligatoria") y ÚNICO (una reseña por reserva)
    bookingId: { type: Number, required: [true, "La reserva es obligatoria"], unique: true },
    // TODO P1.2 · userId: Number obligatorio · travelerName: String obligatorio (copia del nombre desde PostgreSQL)
    userId: { type: Number, required: [true, "El usuario es obligatorio"] },
    travelerName: { type: String, required: [true, "El nombre del viajero es obligatorio"] },
    // TODO P1.3 · tour: referencia DENTRO de MongoDB (ObjectId con ref "Tour"), obligatoria
    tour: { type: mongoose.Schema.Types.ObjectId, ref: "Tour", required: [true, "El tour es obligatorio"] },
    // TODO P1.4 · rating: Number obligatorio ("La calificación es obligatoria"), mínimo 1 ("La calificación mínima es 1"),
    //     máximo 5 ("La calificación máxima es 5") y validación propia: entero ("La calificación debe ser un número entero")
    rating: { type: Number, required: [true, "La calificación es obligatoria"], min: [1, "La calificación mínima es 1"], max: [5, "La calificación máxima es 5"],
      validate: {
        validator: Number.isInteger,
        message: "La calificación debe ser un número entero"
      }
    },
    // TODO P1.5 · comment: String de máximo 300 caracteres ("El comentario no puede superar 300 caracteres")
    comment: { type: String, maxlength: [300, "El comentario no puede superar 300 caracteres"] },
    // TODO P1.6 · tags: arreglo de String con enum ["guia-experto", "puntual", "paisajes", "seguro", "caro"]
    //     y mensaje "La etiqueta {VALUE} no es válida"
    tags: { type: [String], enum: { values: ["guia-experto", "puntual", "paisajes", "seguro", "caro"], message: "La etiqueta {VALUE} no es válida" } }
  },
  { timestamps: true }, // createdAt y updatedAt automáticos
);

// TODO P1.7 · Índice compuesto para "reseñas de un tour, las más nuevas primero"
reviewSchema.index({ tour: 1, createdAt: -1 });
module.exports = mongoose.model("Review", reviewSchema);
