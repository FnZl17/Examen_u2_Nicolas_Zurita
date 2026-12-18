// Comprueba el modelo Review (P1) SIN base de datos: npm run check:p1  (YA ESTÁ HECHO, no lo modifique)
const mongoose = require("mongoose");
const Review = require("../src/models/review");

const ok = [];
const fail = [];
const check = (label, cond) => (cond ? ok : fail).push(label);
const errors = (doc) => {
  const err = new Review(doc).validateSync();
  return err ? Object.values(err.errors).map((e) => e.message) : [];
};
const base = { bookingId: 1, userId: 1, travelerName: "Ana", tour: new mongoose.Types.ObjectId(), rating: 5 };

check("P1.1 bookingId obligatorio con mensaje", errors({ ...base, bookingId: undefined }).includes("La reserva es obligatoria"));
check("P1.1 bookingId único", Review.schema.path("bookingId").options.unique === true);
check("P1.2 userId obligatorio", errors({ ...base, userId: undefined }).length === 1);
check("P1.2 travelerName obligatorio", errors({ ...base, travelerName: undefined }).length === 1);
check("P1.3 tour es ObjectId con ref \"Tour\"",
  Review.schema.path("tour").instance === "ObjectId" && Review.schema.path("tour").options.ref === "Tour");
check("P1.3 tour obligatorio", errors({ ...base, tour: undefined }).length === 1);
check("P1.4 rating obligatorio con mensaje", errors({ ...base, rating: undefined }).includes("La calificación es obligatoria"));
check("P1.4 rating mínimo 1", errors({ ...base, rating: 0 }).includes("La calificación mínima es 1"));
check("P1.4 rating máximo 5", errors({ ...base, rating: 6 }).includes("La calificación máxima es 5"));
check("P1.4 rating entero (validación propia)", errors({ ...base, rating: 4.5 }).includes("La calificación debe ser un número entero"));
check("P1.5 comment máximo 300", errors({ ...base, comment: "x".repeat(301) }).includes("El comentario no puede superar 300 caracteres"));
check("P1.6 tags con enum y mensaje", errors({ ...base, tags: ["barato"] }).includes("La etiqueta barato no es válida"));
check("P1.6 tags acepta los valores del enum", errors({ ...base, tags: ["guia-experto", "puntual", "paisajes", "seguro", "caro"] }).length === 0);
check("P1.7 índice { tour: 1, createdAt: -1 }",
  Review.schema.indexes().some(([fields]) => JSON.stringify(fields) === JSON.stringify({ tour: 1, createdAt: -1 })));
check("timestamps (createdAt y updatedAt)", Boolean(Review.schema.path("createdAt")));
check("documento válido completo", errors({ ...base, comment: "Muy bueno", tags: ["paisajes"] }).length === 0);

ok.forEach((l) => console.log(`  ✔ ${l}`));
fail.forEach((l) => console.log(`  ✘ ${l}`));
console.log(`\nP1: ${ok.length}/${ok.length + fail.length} comprobaciones`);
process.exit(0);
