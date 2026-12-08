const express = require('express');
const taskController = require('../controllers/taskController');
const validateTask = require('../middleware/validateTask');

const router = express.Router();

router.get('/', taskController.list);

router.post('/', validateTask(), taskController.create);

router.get('/:id', taskController.getById);

router.put('/:id', validateTask({ partial: true }), taskController.update);

router.delete('/:id', taskController.remove);

module.exports = router;
