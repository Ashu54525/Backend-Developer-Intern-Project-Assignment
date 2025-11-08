const express = require('express');
const router = express.Router();

const { register, login } = require('../../controllers/auth.controller');
const { registerSchema, loginSchema } = require('../../validators/auth.validator');

function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    next();
  };
}

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);

module.exports = router;
