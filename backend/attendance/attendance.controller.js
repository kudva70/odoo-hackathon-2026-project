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

            const attendance =
                await Attendance.getByUserIdAndDate(userId, date);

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
    }
};

module.exports = attendanceController;