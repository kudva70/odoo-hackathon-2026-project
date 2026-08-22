const Employee = require('./employee.model');

const employeeController = {
    async getAllEmployees(req, res) {
        try {
            const employees = await Employee.getAll();

            res.status(200).json({
                success: true,
                data: employees
            });
        } catch (error) {
            console.error('Error fetching employees:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch employees'
            });
        }
    },

    async getEmployeeById(req, res) {
        try {
            const { userId } = req.params;

            const employee = await Employee.getById(userId);

            if (!employee) {
                return res.status(404).json({
                    success: false,
                    message: 'Employee not found'
                });
            }

            res.status(200).json({
                success: true,
                data: employee
            });
        } catch (error) {
            console.error('Error fetching employee:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch employee'
            });
        }
    },

    async updateEmployeeProfile(req, res) {
        try {
            const { userId } = req.params;
            const { phone, address, job_details, profile_picture } = req.body;

            const updated = await Employee.updateProfile(userId, {
                phone, address, job_details, profile_picture
            });

            res.status(200).json({
                success: true,
                data: updated
            });
        } catch (error) {
            console.error('Error updating employee profile:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to update employee profile'
            });
        }
    }
};

module.exports = employeeController;