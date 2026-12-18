// REPOSITORIO de tours · MongoDB. Único archivo que usa el modelo Tour.
const { isObjectIdOrHexString } = require("mongoose");
const Tour = require("../models/tour");

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// ?q= busca en el nombre sin distinguir mayúsculas
const search = (q) => {
  const filter = q ? { name: { $regex: escapeRegex(String(q)), $options: "i" } } : {};
  return Tour.find(filter).sort({ code: 1 }).select("-__v");
};

const findById = (id) => Tour.findById(id).select("-__v");

// ¿El texto tiene formato de _id de MongoDB? (24 caracteres hexadecimales)
const isValidId = (id) => isObjectIdOrHexString(id);

const existsById = async (id) => isValidId(id) && Boolean(await Tour.exists({ _id: id }));

// TODO P4.1 · findByIds(ids, fields): VARIOS tours en UNA sola consulta con $in, con proyección (select)

const findByIds = async (ids, fields) => {
  if (!ids.length) return [];

  return Tour.find({
    _id: { $in: ids },
  }).select(fields);
};


module.exports = { search, findById, isValidId, existsById, findByIds };
