const db = require('../util/database');

module.exports = class Course {

    constructor(name) {
        this.name = name;
    }

    async save() {
        const [result] = await db.execute(
            'INSERT INTO courses (name) VALUES (?)',
            [this.name]
        );

        return result.insertId;
    }

    static async getAll() {
        const [rows] = await db.execute(
            'SELECT * FROM courses'
        );

        return rows;
    }

    static async getById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM courses WHERE id = ?',
            [id]
        );

        return rows[0];
    }

    static async search(name) {
        const [rows] = await db.execute(
            'SELECT * FROM courses WHERE name LIKE ?',
            [`%${name}%`]
        );

        return rows;
    }

    static async getSummary() {
        const [rows] = await db.execute(
            `SELECT courses.id AS courseId,
            courses.name AS courseName,
            COUNT(tasks.id) AS tasksCount
            FROM courses
            LEFT JOIN tasks
            ON courses.id = tasks.courseId
            GROUP BY courses.id, courses.name`
        );

        return rows;
    }
};