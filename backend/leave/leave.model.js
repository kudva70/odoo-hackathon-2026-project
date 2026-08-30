const pool = require('../db');
const Notification = require('../notifications/notification.model');

const Leave = {
    async getAll() {
        const [rows] = await pool.query(`
            SELECT
                l.id,
                l.user_id,
                u.name,
                u.employee_id,
                l.type,
                DATE_FORMAT(l.start_date, '%Y-%m-%d') AS start_date,
                DATE_FORMAT(l.end_date, '%Y-%m-%d') AS end_date,
                l.remarks,
                l.status,
                l.admin_comment,
                l.approved_by,
                l.created_at,
                l.updated_at
            FROM leave_request l
            JOIN users u ON u.id = l.user_id
            ORDER BY l.created_at DESC
        `);

        return rows;
    },

    async getByUserId(userId) {
        const [rows] = await pool.query(`
            SELECT
                id, user_id, type,
                DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date,
                DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date,
                remarks, status, admin_comment, approved_by,
                created_at, updated_at
            FROM leave_request
            WHERE user_id = ?
            ORDER BY created_at DESC
        `, [userId]);

        return rows;
    },

    async apply(userId, { type, start_date, end_date, remarks }) {
        const [result] = await pool.query(`
            INSERT INTO leave_request (user_id, type, start_date, end_date, remarks, status)
            VALUES (?, ?, ?, ?, ?, 'PENDING')
        `, [userId, type, start_date, end_date, remarks]);

        const [rows] = await pool.query(`
            SELECT
                id, user_id, type,
                DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date,
                DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date,
                remarks, status, admin_comment, approved_by,
                created_at, updated_at
            FROM leave_request WHERE id = ?
        `, [result.insertId]);

        return rows[0];
    },

    async updateStatus(leaveId, { status, admin_comment, approved_by }) {
        await pool.query(`
            UPDATE leave_request
            SET status = ?, admin_comment = ?, approved_by = ?
            WHERE id = ?
        `, [status, admin_comment, approved_by, leaveId]);

        const [rows] = await pool.query(`
            SELECT
                id, user_id, type,
                DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date,
                DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date,
                remarks, status, admin_comment, approved_by,
                created_at, updated_at
            FROM leave_request WHERE id = ?
        `, [leaveId]);

        const leave = rows[0];

        if (leave && (status === 'APPROVED' || status === 'REJECTED')) {
            const title = status === 'APPROVED' ? 'Leave Request Approved' : 'Leave Request Rejected';
            const message = `Your ${leave.type} leave request (${leave.start_date} to ${leave.end_date}) was ${status.toLowerCase()}.` +
                (admin_comment ? ` Comment: ${admin_comment}` : '');

            // Notification failures shouldn't block the actual approval/rejection —
            // log and continue rather than throwing.
            try {
                await Notification.create({
                    user_id: leave.user_id,
                    title,
                    message,
                    type: 'leave',
                });
            } catch (err) {
                console.error('Failed to create leave notification:', err);
            }
        }

        return leave;
    }
};

module.exports = Leave;