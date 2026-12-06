const Task = require('../models/tasks');

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.getAll();
        res.status(200).json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.getUpcomingTasks = async (req, res) => {
    try {
        const tasks = await Task.getUpcoming();
        res.status(200).json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.searchTasks = async (req, res) => {
    try {
        const {
            courseId = null,
            status = null,
            priority = null
        } = req.query;

        const tasks = await Task.search(
            courseId, status, priority
        );

        res.status(200).json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.getById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.addTask = async (req, res) => {
    try {
        const {
            title,
            courseId,
            dueDate,
            priority,
            status
        } = req.body || {};

        if (!title || !courseId || !dueDate ||
            !priority || !status) {
            return res.status(400).json({
                message: 'Missing required fields'
            });
        }

        const task = new Task(
            title, courseId, dueDate, priority, status
        );

        const insertedId = await task.save();

        res.status(201).json({
            message: 'Task saved successfully',
            insertedId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.updateTask = exports.getTasks;

exports.deleteTask = exports.getTasks;