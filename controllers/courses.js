const Course = require('../models/courses');

exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.getAll();
        res.status(200).json(courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.getCoursesSummary = async (req, res) => {
    try {
        const courses = await Course.getSummary();
        res.status(200).json(courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.searchCourses = async (req, res) => {
    try {
        const { name = '' } = req.query;

        const courses = await Course.search(name);
        res.status(200).json(courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.getById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: 'Course not found'
            });
        }

        res.status(200).json(course);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.addCourse = async (req, res) => {
    try {
        const { name } = req.body || {};

        if (!name) {
            return res.status(400).json({
                message: 'Missing required fields'
            });
        }

        const course = new Course(name);
        const insertedId = await course.save();

        res.status(201).json({
            message: 'Course saved successfully',
            insertedId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.updateCourse = exports.getCourses;

exports.deleteCourse = exports.getCourses;