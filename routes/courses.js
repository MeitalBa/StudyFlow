
const express = require('express');
const router = express.Router();

const coursesController = require('../controllers/courses');

router.get('/', coursesController.getCourses);

router.get('/summary', coursesController.getCoursesSummary);

router.get('/search', coursesController.searchCourses);

router.get('/:id', coursesController.getCourseById);

router.post('/', coursesController.addCourse);

router.put('/:id', coursesController.updateCourse);

router.delete('/:id', coursesController.deleteCourse);

module.exports = router;
