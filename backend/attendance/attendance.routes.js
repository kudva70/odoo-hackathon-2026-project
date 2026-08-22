const express = require('express');
const attendanceController = require('./attendance.controller');

const router = express.Router();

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