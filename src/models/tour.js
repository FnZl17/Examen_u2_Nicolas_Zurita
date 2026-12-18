const mongoose = require("mongoose");
const slugify = require("slugify");

// MODELO DE EJEMPLO (YA ESTÁ HECHO): catálogo de tours en MongoDB.
// Úselo como referencia para escribir el modelo Review (P1): validaciones con mensaje,
// arreglo embebido, virtual y pre("validate").
const tourSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      minlength: [5, "El nombre debe tener al menos 5 caracteres"],
      trim: true,
    },
    code: {
      type: String,
      required: [true, "El código es obligatorio"],
      match: [/^TR-\d{3}$/, "El código debe tener el formato TR-001"],
      unique: true,
    },
    region: {
      type: String,
      enum: {
        values: ["sierra", "costa", "amazonia", "galapagos"],
        message: "La región {VALUE} no es válida",
      },
      required: [true, "La región es obligatoria"],
    },
    durationHours: {
      type: Number,
      min: [1, "El tour dura al menos 1 hora"],
      max: [72, "El tour dura como máximo 72 horas"],
    },
    price: { type: Number, min: [0, "El precio no puede ser negativo"] },
    // Arreglo EMBEBIDO: las paradas se leen siempre junto con el tour y no crecen sin límite
    itinerary: [
      {
        _id: false,
        stop: { type: String, required: [true, "La parada necesita un nombre"] },
        minutes: { type: Number, min: [10, "Cada parada dura al menos 10 minutos"] },
      },
    ],
    slug: String,
  },
  { timestamps: true, toJSON: { virtuals: true } },
);

// Virtual: no se guarda, se calcula al leer. Si una proyección (select) dejó fuera los campos, no se calcula
tourSchema.virtual("summary").get(function () {
  if (!this.itinerary || this.durationHours === undefined) return undefined;
  return `${this.name} (${this.code}) · ${this.durationHours} h · ${this.itinerary.length} paradas`;
});

// Mongoose 9: pre("validate") SIN next
tourSchema.pre("validate", function () {
  if (this.name) this.slug = slugify(this.name, { lower: true, strict: true });
});

module.exports = mongoose.model("Tour", tourSchema);
