const express = require('express');
const analyticsController = require('./analytics.controller');

const router = express.Router();

router.get('/overview', analyticsController.getOverview);
router.get('/attendance-summary', analyticsController.getAttendanceSummary);
router.get('/leave-summary', analyticsController.getLeaveSummary);
router.get('/payroll-summary', analyticsController.getPayrollSummary);

module.exports = router;