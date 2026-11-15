const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasks');

router.get('/', tasksController.getTasks);

router.get('/upcoming', tasksController.getUpcomingTasks);

router.get('/search', tasksController.searchTasks);

router.get('/:id', tasksController.getTaskById);

router.post('/', tasksController.addTask);

router.put('/:id', tasksController.updateTask);

router.delete('/:id', tasksController.deleteTask);

module.exports = router;