const Attendance = require('./attendance.model');

const attendanceController = {
    async getAllAttendance(req, res) {
        try {
            const attendance = await Attendance.getAll();

            res.status(200).json({
                success: true,
                data: attendance
            });
        } catch (error) {
            console.error('Error fetching attendance:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch attendance'
            });
        }
    },

    async getAttendanceByUser(req, res) {
        try {
            const { userId } = req.params;

            const attendance = await Attendance.getByUserId(userId);

            res.status(200).json({
                success: true,
                data: attendance
            });
        } catch (error) {
            console.error('Error fetching employee attendance:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch employee attendance'
            });
        }
    },

    async getAttendanceByUserAndDate(req, res) {
        try {
            const { userId, date } = req.params;

            const attendance = await Attendance.getByUserIdAndDate(userId, date);

            if (!attendance) {
                return res.status(404).json({
                    success: false,
                    message: 'Attendance record not found'
                });
            }

            res.status(200).json({
                success: true,
                data: attendance
            });
        } catch (error) {
            console.error('Error fetching attendance record:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch attendance record'
            });
        }
    },

    async getToday(req, res) {
        try {
            const { userId } = req.params;

            const attendance = await Attendance.getToday(userId);

            res.status(200).json({
                success: true,
                data: attendance || null
            });
        } catch (error) {
            console.error('Error fetching today\'s attendance:', error);

            res.status(500).json({
                success: false,
                message: 'Failed to fetch today\'s attendance'
            });
        }
    },

    async checkIn(req, res) {
        try {
            const { userId } = req.body;

            if (!userId) {
                return res.status(400).json({ success: false, message: 'userId is required' });
            }

            const record = await Attendance.checkIn(userId);

            res.status(201).json({ success: true, data: record });
        } catch (error) {
            console.error('Error checking in:', error);

            res.status(400).json({
                success: false,
                message: error.message || 'Failed to check in'
            });
        }
    },

    async checkOut(req, res) {
        try {
            const { userId } = req.body;

            if (!userId) {
                return res.status(400).json({ success: false, message: 'userId is required' });
            }

            const record = await Attendance.checkOut(userId);

            res.status(200).json({ success: true, data: record });
        } catch (error) {
            console.error('Error checking out:', error);

            res.status(400).json({
                success: false,
                message: error.message || 'Failed to check out'
            });
        }
    }
};

module.exports = attendanceController;