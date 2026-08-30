const pool = require('../db');

const Notification = {
    async getByUserId(userId) {
        const [rows] = await pool.query(`
            SELECT id, user_id, title, message, type, is_read, created_at
            FROM notifications
            WHERE user_id = ?
            ORDER BY created_at DESC
            LIMIT 30
        `, [userId]);

        return rows;
    },

    async getUnreadCount(userId) {
        const [rows] = await pool.query(`
            SELECT COUNT(*) AS count FROM notifications
            WHERE user_id = ? AND is_read = 0
        `, [userId]);

        return rows[0].count;
    },

    async create({ user_id, title, message, type }) {
        await pool.query(`
            INSERT INTO notifications (user_id, title, message, type, is_read)
            VALUES (?, ?, ?, ?, 0)
        `, [user_id, title, message, type || 'general']);
    },

    async markRead(id) {
        await pool.query(`UPDATE notifications SET is_read = 1 WHERE id = ?`, [id]);
    },

    async markAllRead(userId) {
        await pool.query(`UPDATE notifications SET is_read = 1 WHERE user_id = ?`, [userId]);
    }
};

module.exports = Notification;