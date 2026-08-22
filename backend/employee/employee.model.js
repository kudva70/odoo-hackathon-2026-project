const pool = require('../db');

const Employee = {
    async getAll() {
        const [rows] = await pool.query(`
            SELECT
                u.id,
                u.employee_id,
                u.name,
                u.email,
                u.role,
                ep.phone,
                ep.address,
                ep.job_details,
                ep.profile_picture,
                u.created_at,
                u.updated_at
            FROM users u
            LEFT JOIN employee_profile ep ON ep.user_id = u.id
            ORDER BY u.name ASC
        `);

        return rows;
    },

    async getById(userId) {
        const [rows] = await pool.query(`
            SELECT
                u.id,
                u.employee_id,
                u.name,
                u.email,
                u.role,
                ep.phone,
                ep.address,
                ep.job_details,
                ep.profile_picture,
                u.created_at,
                u.updated_at
            FROM users u
            LEFT JOIN employee_profile ep ON ep.user_id = u.id
            WHERE u.id = ?
        `, [userId]);

        return rows[0];
    },

    async updateProfile(userId, { phone, address, job_details, profile_picture }) {
        await pool.query(`
            INSERT INTO employee_profile (user_id, phone, address, job_details, profile_picture)
            VALUES (?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                phone = VALUES(phone),
                address = VALUES(address),
                job_details = VALUES(job_details),
                profile_picture = VALUES(profile_picture)
        `, [userId, phone, address, job_details, profile_picture]);

        return this.getById(userId);
    }
};

module.exports = Employee;