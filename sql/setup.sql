CREATE DATABASE IF NOT EXISTS studyflow
CHARACTER SET utf8mb4;

USE studyflow;

CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    courseId INT NOT NULL,
    dueDate DATE NOT NULL,
    priority VARCHAR(20) NOT NULL,
    status VARCHAR(30) NOT NULL,
    FOREIGN KEY (courseId) REFERENCES courses(id)
);

INSERT INTO courses (name)
VALUES
('תכנות WEB'),
('מסדי נתונים'),
('ניהול פרויקטים');

INSERT INTO tasks
(title, courseId, dueDate, priority, status)
VALUES
('מטלה 2', 1, '2026-11-18', 'high', 'in progress'),
('תרגיל 3', 2, '2026-11-20', 'medium', 'not started'),
('דוח קבוצתי', 3, '2026-11-22', 'high', 'not started');