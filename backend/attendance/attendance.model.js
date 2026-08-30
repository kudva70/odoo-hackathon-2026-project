const pool = require('../db');

const Attendance = {
    async getAll() {
        const [rows] = await pool.query(`
            SELECT
                id,
                user_id,
                DATE_FORMAT(date, '%Y-%m-%d') AS date,
                check_in,
                check_out,
                status,
                created_at,
                updated_at
            FROM attendance
            ORDER BY date DESC
        `);

        return rows;
    },

    async getByUserId(userId) {
        const [rows] = await pool.query(`
            SELECT
                id,
                user_id,
                DATE_FORMAT(date, '%Y-%m-%d') AS date,
                check_in,
                check_out,
                status,
                created_at,
                updated_at
            FROM attendance
            WHERE user_id = ?
            ORDER BY date DESC
        `, [userId]);

        return rows;
    },

    async getByUserIdAndDate(userId, date) {
        const [rows] = await pool.query(`
            SELECT
                id,
                user_id,
                DATE_FORMAT(date, '%Y-%m-%d') AS date,
                check_in,
                check_out,
                status,
                created_at,
                updated_at
            FROM attendance
            WHERE user_id = ? AND date = ?
        `, [userId, date]);

        return rows[0];
    }
};

module.exports = Attendance;