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

    async getBySupabaseId(supabaseUserId) {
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
            WHERE u.supabase_user_id = ?
        `, [supabaseUserId]);

        return rows[0];
    },

    async generateEmployeeId(role) {
        const prefix = role === 'ADMIN' ? 'ADM' : 'EMP';

        const [rows] = await pool.query(`
            SELECT employee_id FROM users
            WHERE employee_id LIKE ?
            ORDER BY employee_id DESC
            LIMIT 1
        `, [`${prefix}%`]);

        if (rows.length === 0) {
            return `${prefix}001`;
        }

        const lastNumber = parseInt(rows[0].employee_id.replace(prefix, ''), 10);
        const nextNumber = String(lastNumber + 1).padStart(3, '0');

        return `${prefix}${nextNumber}`;
    },

    async syncUser({ supabase_user_id, name, email, role }) {
        // Idempotent: if this Supabase user already has a MySQL row
        // (e.g. they refreshed the signup confirmation page), don't duplicate it.
        const existing = await this.getBySupabaseId(supabase_user_id);
        if (existing) {
            return existing;
        }

        const normalizedRole = role === 'ADMIN' ? 'ADMIN' : 'EMPLOYEE';
        const employeeId = await this.generateEmployeeId(normalizedRole);

        const [result] = await pool.query(`
            INSERT INTO users (supabase_user_id, employee_id, name, email, role)
            VALUES (?, ?, ?, ?, ?)
        `, [supabase_user_id, employeeId, name, email, normalizedRole]);

        return this.getById(result.insertId);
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