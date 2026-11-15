const { tasks } = require('../data');

// מחזירה את כל המשימות
exports.getTasks = (req, res) => {
  res.json(tasks);
};

// שתי המשימות הקרובות שעדיין לא הושלמו
exports.getUpcomingTasks = (req, res) => {
  const upcomingTasks = [...tasks]
    .filter(task => task.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 2);

  res.json(upcomingTasks);
};


 
// חיפוש משימות לפי קורס, סטטוס ועדיפות
exports.searchTasks = (req, res) => {
  const { courseId, status, priority } = req.query;

  const filteredTasks = tasks.filter(task =>
    (!courseId || task.courseId === Number(courseId)) &&
    (!status || task.status === status) &&
    (!priority || task.priority === priority)
  );

  res.json(filteredTasks);
};

// שליפת משימה לפי מזהה
exports.getTaskById = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.json(task);
};

// הוספת משימה - פונקציית הכנה
exports.addTask = (req, res) => {
  res.json(tasks);
};

// עדכון משימה - פונקציית הכנה
exports.updateTask = (req, res) => {
  res.json(tasks);
};

// מחיקת משימה - פונקציית הכנה
exports.deleteTask = (req, res) => {
  res.json(tasks);
};
