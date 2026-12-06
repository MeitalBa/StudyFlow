const db = require('../util/database');

module.exports = class Task {

    constructor(title, courseId, dueDate, priority, status) {
        this.title = title;
        this.courseId = courseId;
        this.dueDate = dueDate;
        this.priority = priority;
        this.status = status;
    }

    async save() {
        const [result] = await db.execute(
            `INSERT INTO tasks
            (title, courseId, dueDate, priority, status)
            VALUES (?, ?, ?, ?, ?)`,
            [
                this.title,
                this.courseId,
                this.dueDate,
                this.priority,
                this.status
            ]
        );

        return result.insertId;
    }

    static async getAll() {
        const [rows] = await db.execute(
            'SELECT * FROM tasks'
        );

        return rows;
    }

    static async getUpcoming() {
        const [rows] = await db.execute(
            `SELECT * FROM tasks
            WHERE status != 'completed'
            ORDER BY dueDate ASC
            LIMIT 2`
        );

        return rows;
    }

    static async getById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM tasks WHERE id = ?',
            [id]
        );

        return rows[0];
    }

    static async search(courseId, status, priority) {
        const [rows] = await db.execute(
            `SELECT * FROM tasks
            WHERE (? IS NULL OR courseId = ?)
            AND (? IS NULL OR status = ?)
            AND (? IS NULL OR priority = ?)`,
            [
                courseId, courseId,
                status, status,
                priority, priority
            ]
        );

        return rows;
    }
};