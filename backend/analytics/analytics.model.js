const pool = require('../db');

const Analytics = {
    async getAttendanceSummary() {
        const [rows] = await pool.query(`
            SELECT status, COUNT(*) AS count
            FROM attendance
            GROUP BY status
        `);
        return rows;
    },

    async getLeaveSummary() {
        const [rows] = await pool.query(`
            SELECT status, COUNT(*) AS count
            FROM leave_request
            GROUP BY status
        `);
        return rows;
    },

    async getPayrollSummary() {
        const [rows] = await pool.query(`
            SELECT
                COUNT(*) AS total_employees,
                COALESCE(SUM(salary), 0) AS total_monthly_payroll,
                COALESCE(AVG(salary), 0) AS average_salary
            FROM payroll
        `);
        return rows[0];
    },

    async getOverview() {
        const [[employeeCount]] = await pool.query(`
            SELECT COUNT(*) AS total_employees FROM users WHERE role = 'EMPLOYEE'
        `);

        const attendance = await this.getAttendanceSummary();
        const leave = await this.getLeaveSummary();
        const payroll = await this.getPayrollSummary();

        return {
            total_employees: employeeCount.total_employees,
            attendance_summary: attendance,
            leave_summary: leave,
            payroll_summary: payroll
        };
    }
};

module.exports = Analytics;