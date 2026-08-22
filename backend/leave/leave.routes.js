const express = require('express');
const leaveController = require('./leave.controller');

const router = express.Router();

router.get('/', leaveController.getAllLeaves);
router.get('/user/:userId', leaveController.getLeavesByUser);
router.post('/user/:userId', leaveController.applyLeave);
router.put('/:leaveId/status', leaveController.updateLeaveStatus);

module.exports = router;