const pool = require('../db');

const Payroll = {
    async getAll() {
        const [rows] = await pool.query(`
            SELECT
                p.id,
                p.user_id,
                u.name,
                u.employee_id,
                p.salary,
                p.salary_structure,
                p.created_at,
                p.updated_at
            FROM payroll p
            JOIN users u ON u.id = p.user_id
            ORDER BY u.name ASC
        `);

        return rows;
    },

    async getByUserId(userId) {
        const [rows] = await pool.query(`
            SELECT
                p.id,
                p.user_id,
                u.name,
                u.employee_id,
                p.salary,
                p.salary_structure,
                p.created_at,
                p.updated_at
            FROM payroll p
            JOIN users u ON u.id = p.user_id
            WHERE p.user_id = ?
        `, [userId]);

        return rows[0];
    },

    async updateSalary(userId, { salary, salary_structure }) {
        await pool.query(`
            INSERT INTO payroll (user_id, salary, salary_structure)
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE
                salary = VALUES(salary),
                salary_structure = VALUES(salary_structure)
        `, [userId, salary, JSON.stringify(salary_structure)]);

        return this.getByUserId(userId);
    }
};

module.exports = Payroll;