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

    async syncUser(req, res) {
        try {
            const { supabase_user_id, name, email, role } = req.body;

            if (!supabase_user_id || !name || !email) {
                return res.status(400).json({
                    success: false,
                    message: 'supabase_user_id, name, and email are required'
                });
            }

            const user = await Employee.syncUser({ supabase_user_id, name, email, role });

            res.status(201).json({
                success: true,
                data: user
            });
        } catch (error) {
            console.error('Error syncing user:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to sync user'
            });
        }
    },

    async getBySupabaseId(req, res) {
        try {
            const { supabaseUserId } = req.params;

            const user = await Employee.getBySupabaseId(supabaseUserId);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.status(200).json({
                success: true,
                data: user
            });
        } catch (error) {
            console.error('Error fetching user by supabase id:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch user'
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