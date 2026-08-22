const Leave = require('./leave.model');

const leaveController = {
    async getAllLeaves(req, res) {
        try {
            const leaves = await Leave.getAll();
            res.status(200).json({ success: true, data: leaves });
        } catch (error) {
            console.error('Error fetching leaves:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch leaves' });
        }
    },

    async getLeavesByUser(req, res) {
        try {
            const { userId } = req.params;
            const leaves = await Leave.getByUserId(userId);
            res.status(200).json({ success: true, data: leaves });
        } catch (error) {
            console.error('Error fetching user leaves:', error);
            res.status(500).json({ success: false, message: 'Failed to fetch user leaves' });
        }
    },

    async applyLeave(req, res) {
        try {
            const { userId } = req.params;
            const { type, start_date, end_date, remarks } = req.body;

            const leave = await Leave.apply(userId, { type, start_date, end_date, remarks });

            res.status(201).json({ success: true, data: leave });
        } catch (error) {
            console.error('Error applying for leave:', error);
            res.status(500).json({ success: false, message: 'Failed to apply for leave' });
        }
    },

    async updateLeaveStatus(req, res) {
        try {
            const { leaveId } = req.params;
            const { status, admin_comment, approved_by } = req.body;

            const leave = await Leave.updateStatus(leaveId, { status, admin_comment, approved_by });

            res.status(200).json({ success: true, data: leave });
        } catch (error) {
            console.error('Error updating leave status:', error);
            res.status(500).json({ success: false, message: 'Failed to update leave status' });
        }
    }
};

module.exports = leaveController;
