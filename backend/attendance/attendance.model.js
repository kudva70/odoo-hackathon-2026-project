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
    },

    async getToday(userId) {
        return this.getByUserIdAndDate(userId, new Date().toISOString().slice(0, 10));
    },

    async checkIn(userId) {
        const today = new Date().toISOString().slice(0, 10);
        const existing = await this.getByUserIdAndDate(userId, today);

        if (existing) {
            throw new Error('Already checked in today');
        }

        const now = new Date().toTimeString().slice(0, 8);

        await pool.query(`
            INSERT INTO attendance (user_id, date, check_in, status)
            VALUES (?, ?, ?, 'PRESENT')
        `, [userId, today, now]);

        return this.getByUserIdAndDate(userId, today);
    },

    async checkOut(userId) {
        const today = new Date().toISOString().slice(0, 10);
        const existing = await this.getByUserIdAndDate(userId, today);

        if (!existing) {
            throw new Error('You need to check in before checking out');
        }

        if (existing.check_out) {
            throw new Error('Already checked out today');
        }

        const now = new Date().toTimeString().slice(0, 8);

        // If checked out before 2pm, mark as HALF_DAY instead of PRESENT.
        const checkOutHour = parseInt(now.split(':')[0], 10);
        const status = checkOutHour < 14 ? 'HALF_DAY' : 'PRESENT';

        await pool.query(`
            UPDATE attendance
            SET check_out = ?, status = ?
            WHERE user_id = ? AND date = ?
        `, [now, status, userId, today]);

        return this.getByUserIdAndDate(userId, today);
    }
};

module.exports = Attendance;