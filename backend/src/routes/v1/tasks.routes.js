// backend/src/routes/v1/tasks.routes.js
const express = require('express');
const router = express.Router();

const auth = require('../../middlewares/auth.middleware');
const tasks = require('../../controllers/tasks.controller');
const { createSchema } = require('../../validators/task.validator');

function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    next();
  };
}

// All /tasks routes are protected
router.use(auth);

router.post('/', validate(createSchema), tasks.createTask);
router.get('/', tasks.getTasks);
router.get('/:id', tasks.getTask);
router.put('/:id', tasks.updateTask);
router.delete('/:id', tasks.deleteTask);

module.exports = router;
