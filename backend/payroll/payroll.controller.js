const Payroll = require('./payroll.model');

const payrollController = {
    async getAllPayroll(req, res) {
        try {
            const payroll = await Payroll.getAll();

            res.status(200).json({
                success: true,
                data: payroll
            });
        } catch (error) {
            console.error('Error fetching payroll:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch payroll'
            });
        }
    },

    async getPayrollByUser(req, res) {
        try {
            const { userId } = req.params;

            const payroll = await Payroll.getByUserId(userId);

            if (!payroll) {
                return res.status(404).json({
                    success: false,
                    message: 'Payroll record not found'
                });
            }

            res.status(200).json({
                success: true,
                data: payroll
            });
        } catch (error) {
            console.error('Error fetching payroll record:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch payroll record'
            });
        }
    },

    async updatePayroll(req, res) {
        try {
            const { userId } = req.params;
            const { salary, salary_structure } = req.body;

            const updated = await Payroll.updateSalary(userId, { salary, salary_structure });

            res.status(200).json({
                success: true,
                data: updated
            });
        } catch (error) {
            console.error('Error updating payroll:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to update payroll'
            });
        }
    }
};

module.exports = payrollController;