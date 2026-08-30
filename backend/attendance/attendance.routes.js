const express = require('express');
const attendanceController = require('./attendance.controller');

const router = express.Router();

// Specific routes before param routes, same reasoning as employee.routes.js.
router.post('/checkin', attendanceController.checkIn);
router.post('/checkout', attendanceController.checkOut);
router.get('/today/:userId', attendanceController.getToday);

router.get('/', attendanceController.getAllAttendance);

router.get(
    '/user/:userId',
    attendanceController.getAttendanceByUser
);

router.get(
    '/user/:userId/date/:date',
    attendanceController.getAttendanceByUserAndDate
);

module.exports = router;