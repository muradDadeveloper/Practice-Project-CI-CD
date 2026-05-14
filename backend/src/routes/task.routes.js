// CI/CD Role: Maps external HTTP requests to internal controllers for continuous delivery payload processing.
const express = require('express');
const { body } = require('express-validator');
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/task.controller');
const { validate } = require('../middleware/validate.middleware');

const router = express.Router();

// GET /tasks
router.get('/', getTasks);

// POST /tasks
router.post(
  '/',
  [
    body('title')
      .notEmpty()
      .withMessage('Task title is required')
      .isString()
      .withMessage('Title must be a string'),
    body('status')
      .optional()
      .isIn(['pending', 'in-progress', 'completed'])
      .withMessage('Invalid status value'),
  ],
  validate,
  createTask
);

// PUT /tasks/:id
router.put(
  '/:id',
  [
    body('title')
      .optional()
      .notEmpty()
      .withMessage('Task title cannot be empty')
      .isString()
      .withMessage('Title must be a string'),
    body('status')
      .optional()
      .isIn(['pending', 'in-progress', 'completed'])
      .withMessage('Invalid status value'),
  ],
  validate,
  updateTask
);

// DELETE /tasks/:id
router.delete('/:id', deleteTask);

module.exports = router;
