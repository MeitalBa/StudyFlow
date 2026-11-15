
const { tasks, courses } = require('../data');

// החזרת כל הקורסים
exports.getCourses = (req, res) => {
  res.json(courses);
};

// החזרת סיכום המשימות בכל קורס
exports.getCoursesSummary = (req, res) => {
  const summary = courses.map(course => {
    return {
      courseId: course.id,
      courseName: course.name,
      tasksCount: tasks.filter(task =>
        task.courseId === course.id
      ).length
    };
  });

  res.json(summary);
};

// חיפוש קורסים לפי שם
exports.searchCourses = (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.json(courses);
  }

  const filtered = courses.filter(course =>
    course.name.includes(name)
  );

  res.json(filtered);
};

// שליפת קורס לפי מזהה
exports.getCourseById = (req, res) => {
  const id = Number(req.params.id);
  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({
      message: 'Course not found'
    });
  }

  res.json(course);
};

// הוספת קורס - פונקציית הכנה
exports.addCourse = (req, res) => {
  res.json(courses);
};

// עדכון קורס - פונקציית הכנה
exports.updateCourse = (req, res) => {
  res.json(courses);
};

// מחיקת קורס - פונקציית הכנה
exports.deleteCourse = (req, res) => {
  res.json(courses);
};
