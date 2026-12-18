const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepository = require("../repositories/userRepository");
const httpError = require("../utils/httpError");

const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) throw httpError(400, "name, email y password son obligatorios");
  if (await userRepository.findByEmail(email)) throw httpError(409, "El correo ya está registrado");
  const user = await userRepository.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
    role: "USER",
  });
  return { id: user.id, name: user.name, email: user.email, role: user.role };
};

const loginUser = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email);
  if (!user || !(await bcrypt.compare(password ?? "", user.password))) {
    throw httpError(400, "Correo o contraseña incorrectos");
  }
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "4h" });
};

module.exports = { registerUser, loginUser };
