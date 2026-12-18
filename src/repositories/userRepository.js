// REPOSITORIO de usuarios · PostgreSQL (YA ESTÁ HECHO)
const prisma = require("../db/prisma");

const findByEmail = (email) => prisma.user.findUnique({ where: { email } });

const create = (data) => prisma.user.create({ data });

module.exports = { findByEmail, create };
