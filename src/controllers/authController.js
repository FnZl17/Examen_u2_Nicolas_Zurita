const { registerUser, loginUser } = require("../services/authService");
const handleError = require("../utils/handleError");

const register = async (req, res) => {
  try {
    res.status(201).json(await registerUser(req.body ?? {}));
  } catch (error) {
    handleError(res, error);
  }
};

const login = async (req, res) => {
  try {
    res.json({ token: await loginUser(req.body ?? {}) });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { register, login };
